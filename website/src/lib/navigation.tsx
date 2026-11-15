"use client";
import { useSyncExternalStore, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const eventName = "atlas:filters";
const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  window.addEventListener("hashchange", listener);
  window.addEventListener(eventName, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("hashchange", listener);
    window.removeEventListener(eventName, listener);
  };
};
const snapshot = () => `${window.location.search}|${window.location.hash}`;

export function usePageLocation() {
  const pathname = usePathname();
  const value = useSyncExternalStore(subscribe, snapshot, () => "|");
  const separator = value.indexOf("|");
  return {
    pathname,
    search: value.slice(0, separator),
    hash: value.slice(separator + 1),
  };
}

// Next.js supports native history: local filters do not need server round trips.
export function useCatalogFilters() {
  const location = usePageLocation();
  const params = new URLSearchParams(location.search);
  const update = (
    next: URLSearchParams | Record<string, string>,
    options?: { replace?: boolean },
  ) => {
    const query = new URLSearchParams(next).toString();
    const url = `${location.pathname}${query ? `?${query}` : ""}`;
    if (options?.replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(eventName));
  };
  return [params, update] as const;
}

export function NavigationLink(props: ComponentProps<typeof Link>) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const target = props.href.toString().replace(/\/$/, "") || "/";
  const active = pathname === target;
  return (
    <Link
      {...props}
      className={active ? "active" : undefined}
      aria-current={active ? "page" : undefined}
    />
  );
}
