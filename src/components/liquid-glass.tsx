"use client";

import { useEffect, useId, useRef } from "react";
import { createLensMap, glassTone } from "@/lib/glass-optics";

const maps = new Map<string, string>();

/** Decoration only: the original semantic control and its focus ring stay intact. */
export function GlassMaterial() {
  const id = `glass-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ref = useRef<HTMLSpanElement>(null);
  const image = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!host || !layer) return;
    const reduceTransparency = matchMedia("(prefers-reduced-transparency: reduce)");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let pointerFrame = 0;
    let lastSize = "";

    const resize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (reduceTransparency.matches || !image.current) return;
        const width = host.offsetWidth;
        const height = host.offsetHeight;
        if (!width || !height) return;
        const radius = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || height / 2, height / 2);
        const key = `${width}:${height}:${radius}`;
        if (key === lastSize) return;
        lastSize = key;
        let uri = maps.get(key);
        if (!uri) {
          const map = createLensMap(width, height, radius);
          const canvas = document.createElement("canvas");
          canvas.width = map.width;
          canvas.height = map.height;
          const context = canvas.getContext("2d");
          if (!context) return;
          context.putImageData(new ImageData(map.pixels, map.width, map.height), 0, 0);
          uri = canvas.toDataURL();
          if (maps.size >= 24) maps.delete(maps.keys().next().value!);
          maps.set(key, uri);
        }
        image.current.setAttribute("href", uri);
        layer.style.setProperty("--glass-lens", `url("#${id}")`);
      });
    };

    const move = (event: PointerEvent) => {
      if (!finePointer.matches || reduceMotion.matches || pointerFrame) return;
      const { clientX, clientY } = event;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        const box = host.getBoundingClientRect();
        host.style.setProperty("--glass-pointer-x", String((clientX - box.left) / box.width - .5));
        host.style.setProperty("--glass-pointer-y", String((clientY - box.top) / box.height - .5));
      });
    };
    const leave = () => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      host.style.removeProperty("--glass-pointer-x");
      host.style.removeProperty("--glass-pointer-y");
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    reduceTransparency.addEventListener("change", resize);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    resize();
    return () => {
      observer.disconnect();
      reduceTransparency.removeEventListener("change", resize);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pointerFrame);
      leave();
    };
  }, [id]);

  return <span ref={ref} className="glass-material" aria-hidden="true">
    <svg className="glass-definitions" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <defs><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage ref={image} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="normal"/>
        <feDisplacementMap in="SourceGraphic" in2="normal" scale="16" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs>
    </svg>
    <span className="glass-lens"/>
    <span className="glass-diffusion"/>
    <span className="glass-shine"/>
  </span>;
}

/** One throttled scene sampler for the two controls that float across sections. */
export function GlassEnvironment() {
  useEffect(() => {
    const surfaces = [...document.querySelectorAll<HTMLElement>("[data-glass-adaptive]")];
    let frame = 0;
    let timer = 0;
    const update = () => {
      frame = 0;
      for (const surface of surfaces) {
        const box = surface.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight || getComputedStyle(surface).visibility === "hidden") continue;
        const y = box.top + box.height * .5;
        let photograph = false;
        const tones = [.15, .5, .85].map(position => {
          const layers = document.elementsFromPoint(box.left + box.width * position, y)
            .filter(element => !element.closest(".liquid-glass") && element.closest("main,footer"));
          photograph ||= layers.some(element => element instanceof HTMLImageElement);
          let scene = layers[0]?.closest("article,section,footer") ?? document.body;
          while (scene) {
            const channels = getComputedStyle(scene).backgroundColor.match(/[\d.]+/g)?.map(Number);
            if (channels && (channels.length < 4 || channels[3] > .85)) {
              return glassTone(channels[0], channels[1], channels[2]);
            }
            scene = scene.parentElement!;
          }
          return "dark";
        });
        // Photos and mixed scenes use a protective dark material instead of guessing their pixels.
        surface.dataset.glassTone = photograph || tones.some(tone => tone !== tones[0]) ? "dark" : tones[0];
      }
    };
    const schedule = () => {
      if (timer || frame) return;
      timer = window.setTimeout(() => { timer = 0; frame = requestAnimationFrame(update); }, 80);
    };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    schedule();
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
