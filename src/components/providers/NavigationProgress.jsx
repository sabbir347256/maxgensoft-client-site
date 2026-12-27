"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function ProgressBarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams?.toString() || ""}`;

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const intervalRef = useRef(null);
  const hideRef = useRef(null);
  const maxRef = useRef(null);

  const clearAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (hideRef.current) clearTimeout(hideRef.current);
    if (maxRef.current) clearTimeout(maxRef.current);
  };

  const finish = () => {
    clearAll();
    setProgress((prev) => (prev > 0 ? 100 : 0));
    hideRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 220);
  };

  const start = () => {
    clearAll();
    setVisible(true);
    setProgress(20);

    intervalRef.current = setInterval(() => {
      setProgress((prev) => (prev >= 85 ? prev : prev + 7));
    }, 180);

    // Fail-safe: route change মিস হলেও ৩ সেকেন্ডে আটকে থাকবে না
    maxRef.current = setTimeout(() => {
      finish();
    }, 3000);
  };

  useEffect(() => {
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;

      const href = a.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        a.target === "_blank" ||
        a.hasAttribute("download") ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;

        const nextKey = `${url.pathname}?${url.searchParams.toString()}`;
        if (nextKey !== routeKey) {
          start();
        }
      } catch {
        // ignore
      }
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearAll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[3px]"
    >
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 transition-[width] duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default function NavigationProgress() {
  return (
    <Suspense fallback={null}>
      <ProgressBarInner />
    </Suspense>
  );
}
