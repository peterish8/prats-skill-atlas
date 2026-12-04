# Research basis and evidence ledger

Research date: **16 October 2026**. Firecrawl web searches and individual-page scrapes were used. Some results were cached. No full-site crawl or access bypass was used. This register is a paraphrased synthesis, not an archive of copyrighted page text.

## What informed the direction

The user supplied six images: an architectural cutout with a small graph; an archival paper collage with red annotation; a restrained paper chart; a clipping with yellow marker and outlined subject; a labeled dissection; and a specimen/portrait composition. These support the chosen ivory-paper, evidence-first visual direction. They do not establish an official universal Vox brand specification.

The implementation therefore uses original vector architecture and document actors, source/value comparison, purposeful annotations, and four-beat frames. It does not copy Vox logos or footage. No external photograph was downloaded for the app.

## Source register

| Source | Retrieved evidence | How it informs the skill | Limit |
|---|---|---|---|
| [Vox Media: Explainer Studio announcement](https://www.voxmedia.com/about-vox-media/2017/10/13/16459628/vox-creative-expands-its-video-offering-for-advertisers-with-the-explainer-studio/) (13 Oct 2017) | Publisher describes translating complex subjects through custom storytelling/design/animation/material personality | Begin with explanatory purpose rather than copying a texture | Historical branded-content description; not an official current design manual |
| [Jackie Lay: Explained Season 3](http://jackielay.com/motion_voxseason3.php) | Creator states storyboard/design/animation work; episode examples and credits | Storyboarding and art direction are substantial parts of the work | Text and image references retrieved; not a frame-by-frame analysis of the embedded reel |
| [Jackie Lay: The Mind, Explained](http://jackielay.com/motion_voxcreativity.php) | Creator portfolio for depicting creativity, with production credits | Abstract concepts need designed visual metaphors | Portfolio text does not specify numerical animation timings |
| [The Pudding: implementing scrollytelling](https://pudding.cool/process/how-to-implement-scrollytelling/) (Jan 2017, Nov update) | Distinguishes monitoring natural scroll from manipulating scroll; describes bounded sticky graphics | Preserve scrolling; mix article sections and short scrollytelling segments | Historical library comparison, not a recommendation to install its old dependencies |
| [Motion: React scroll animations](https://motion.dev/docs/react-scroll-animations) | Separates scroll-triggered and scroll-linked patterns | Choose the animation owner deliberately | Vendor performance claims are not an app benchmark |
| [Motion: useScroll](https://motion.dev/docs/react-use-scroll) | Motion values, progress, target/container and offsets | Scroll-linked parallax/progress without whole-page state updates | Validate against installed version |
| [Motion: useInView](https://motion.dev/docs/react-use-in-view) | Visibility detection and options | Stop frame work offscreen | Visibility by itself does not pause a JS loop or TTS |
| [Motion: useReducedMotion](https://motion.dev/docs/react-use-reduced-motion) | Reacts to OS preference; examples removing travel/autoplay | Provide discrete/low-motion alternatives | Hook usage does not prove complete accessibility |
| [MDN: animation-play-state](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state) | CSS animation running/paused semantics | Pause CSS animations deliberately | Does not pause speech, RAF, or arbitrary JS |
| [MDN: SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) | Voice discovery, `voiceschanged`, queue control, utterances | Browser narration controls and lifecycle | Device voices/services vary; audio quality not guaranteed |
| [WCAG: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | User controls for qualifying moving/auto-updating content; discusses hover-only insufficiency | Persistent pause controls; reading shouldn't require holding focus | Not a complete accessibility assessment |
| [Chris Moran: How VOX breaks the Digital Feel](https://www.youtube.com/watch?v=sACZlG7z35Q) (17 Jan 2026, as listed) | Search and page metadata described texture, timing, screen treatments, and footage unification; chapter headings retrieved | Optional further viewing only | Retrieval included an error/player shell; no usable full transcript or video playback was analyzed |

## Evidence versus design synthesis

**Directly grounded in retrieved official/creator material:** scroll-linked vs triggered distinction, browser voice APIs, reduced-motion branching, CSS pause limitations, natural-scroll storytelling distinction, storyboard/design/animation authorship, and the publisher's emphasis on custom explanation.

**Our synthesis, not claimed publisher rules:** exact ivory palette, 1–6° artifact rotation, 4–7 second starting beat duration, typography ranges, marker/circle recipes, layout templates, and the implementation's clock/queue architecture. These choices came from the supplied reference direction and engineering judgment.

**Not established:** complete history of Vox visual design, proprietary production workflow, official Vox typefaces or timing standards, any right to reuse third-party artwork, measured learning improvements, app performance advantages, or a full accessibility audit.

## Initial implementation case

Application: `~/Desktop/Frnds/explainer`, a Next.js/React educational companion for a Svelte frontend viva. The user requested retaining the existing study look and adding an editorial scrollable mode with motion frames and browser TTS. The research should be reused as a method, not as a requirement that future apps have these same products/content/framework.

Frames: financial assertion/source comparison, browser/backend/evidence responsibilities, state/derived/view dependency, and distinct evidence outcomes. Website narration uses the browser speech API; it is not an encoded video soundtrack.
