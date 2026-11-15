"use client";

import { useEffect, useRef } from "react";

// A flowing sky field adapted from the owner's FinanceAPI shader renderer:
// domain-warped noise plus soft light ribbons. `energy` (0–1) speeds the flow
// and brightens the ribbons. Offscreen, hidden tabs and reduced motion stop
// the loop; without WebGL the CSS gradient behind the canvas remains.

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 r,gp;uniform float t,e,gw;uniform vec3 c0,c1,c2,c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float n(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
 vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
 vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);
 vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
 vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
 vec3 x=2.*fract(p*C.www)-1.;vec3 hh=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
 m*=1.79284291400159-.85373472095314*(a0*a0+hh*hh);
 vec3 g;g.x=a0.x*x0.x+hh.x*x0.y;g.yz=a0.yz*x12.xz+hh.yz*x12.yw;
 return .5+.5*(130.*dot(m,g));}
float fbm(vec2 p){float v=0.,a=.55;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<3;i++){v+=a*n(p);p=m*p*1.7;a*=.45;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;
 float s=t*.06;
 vec2 p=(uv-.5)*vec2(r.x/r.y,1.)*.85+vec2(.5,.15)*s;
 vec2 q=vec2(fbm(p+vec2(0.,s)),fbm(p+vec2(5.2,1.3)-s));
 vec2 w=vec2(fbm(p+1.2*q+vec2(1.7,9.2)+s*.8),fbm(p+1.2*q+vec2(8.3,2.8)-s*.7));
 float f=fbm(p+1.4*w);
 vec3 col=mix(c0,c1,smoothstep(.1,.9,f));
 col=mix(col,c2,smoothstep(.3,1.,length(q))*.7);
 col=mix(col,c3,smoothstep(.35,.95,w.x*f*1.7)*.6);
 float glow=exp(-3.*length(uv-gp-vec2(.12*sin(s*2.),.1*cos(s*1.7))));
 col=mix(col,c3,glow*(gw+.3*e));
 float b=sin((p.y*1.4+p.x*.4+1.1*f+.8*q.x)*6.-s*(9.+14.*e));
 col=mix(col,c3,smoothstep(.86-.12*e,1.,b)*(.12+.45*e));
 col=mix(col,c2,smoothstep(.9,1.,-b)*(.08+.2*e));
 col=mix(col,c0,smoothstep(.55,1.,1.-uv.y)*.15);
 col+=(h(gl_FragCoord.xy+fract(t))-.5)/220.;
 gl_FragColor=vec4(col,1.);}`;

const rgb = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
};

export function FlowShader({
  colors,
  energy = 0,
  glow = [0.78, 0.82],
  className,
  paused = false,
  glowStrength = 0.35,
  followPointer = false,
}: {
  colors: [string, string, string, string];
  energy?: number;
  glow?: [number, number];
  className?: string;
  paused?: boolean;
  /** How strongly the light pool tints the field (0–1). */
  glowStrength?: number;
  /** Let the light pool follow the pointer across the canvas's parent. */
  followPointer?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(energy);
  target.current = energy;
  const hold = useRef(paused);
  const controls = useRef<{ start: () => void; stop: () => void } | null>(null);
  const palette = colors.join();
  useEffect(() => {
    hold.current = paused;
    if (paused) controls.current?.stop();
    else controls.current?.start();
  }, [paused]);
  useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext("webgl", {
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });
    if (!element || !gl) return;
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vertex = compile(gl.VERTEX_SHADER, VERT);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vertex || !fragment) return;
    const program = gl.createProgram()!;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const location = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const [ur, ut, ue, ugp] = ["r", "t", "e", "gp"].map(uniform);
    palette
      .split(",")
      .forEach((hex, index) => gl.uniform3fv(uniform(`c${index}`), rgb(hex)));
    gl.uniform1f(uniform("gw"), glowStrength);
    // Light-pool position in shader space (origin bottom-left, centred
    // offset as in the fragment shader); eased toward the pointer.
    const home: [number, number] = [glow[0], glow[1]];
    const aim: [number, number] = [...home];
    const pool: [number, number] = [...home];
    gl.uniform2f(ugp, pool[0], pool[1]);
    const surface = element.parentElement;
    const onPointer = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      aim[0] = (event.clientX - box.left) / box.width;
      aim[1] = 1 - (event.clientY - box.top) / box.height;
      start();
    };
    const onLeave = () => {
      aim[0] = home[0];
      aim[1] = home[1];
    };
    if (followPointer && surface) {
      surface.addEventListener("pointermove", onPointer);
      surface.addEventListener("pointerleave", onLeave);
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let clock = 8;
    let level = target.current;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const draw = () => {
      const width = Math.max(2, Math.round(element.clientWidth * 0.5));
      const height = Math.max(2, Math.round(element.clientHeight * 0.5));
      if (element.width !== width || element.height !== height) {
        element.width = width;
        element.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(ur, width, height);
      gl.uniform1f(ut, clock);
      gl.uniform1f(ue, level);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      element.dataset.ready = "true";
    };
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      level += (target.current - level) * Math.min(1, dt * 4);
      clock += dt * (1 + level * 2.5);
      pool[0] += (aim[0] - pool[0]) * Math.min(1, dt * 5);
      pool[1] += (aim[1] - pool[1]) * Math.min(1, dt * 5);
      gl.uniform2f(ugp, pool[0], pool[1]);
      draw();
      start();
    };
    const start = () => {
      if (raf || hold.current || !visible || document.hidden || still.matches)
        return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    draw();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    observer.observe(element);
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotion = () => (still.matches ? (stop(), draw()) : start());
    const onResize = () => draw();
    document.addEventListener("visibilitychange", onVisibility);
    still.addEventListener("change", onMotion);
    window.addEventListener("resize", onResize);
    controls.current = { start, stop };
    start();
    return () => {
      controls.current = null;
      surface?.removeEventListener("pointermove", onPointer);
      surface?.removeEventListener("pointerleave", onLeave);
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      still.removeEventListener("change", onMotion);
      window.removeEventListener("resize", onResize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // glow is a static placement per surface
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [palette]);
  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
