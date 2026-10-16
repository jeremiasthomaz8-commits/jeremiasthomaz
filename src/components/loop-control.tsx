"use client";
import { useEffect, useState } from "react";

export function LoopControl() {
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    document.documentElement.dataset.marqueesPaused=String(paused);
    return ()=>{delete document.documentElement.dataset.marqueesPaused;};
  },[paused]);
  return <button className="loop-control" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?"Retomar textos em movimento":"Pausar textos em movimento"}</button>;
}
