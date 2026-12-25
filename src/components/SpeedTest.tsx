"use client";
import { useEffect, useRef, useState } from "react";
import { performance as copy } from "@/data";

const lanes = [copy.before, copy.after];
const longest = Math.max(...lanes.map((l) => l.seconds));

/** Runs both response times in real time, so the visitor feels the wait. */
export function SpeedTest() {
  const [elapsed, setElapsed] = useState<number | null>(null);
  const frame = useRef(0);
  const running = elapsed !== null && elapsed < longest;

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function run() {
    cancelAnimationFrame(frame.current);
    const start = Date.now();
    const tick = () => {
      const seconds = Math.min((Date.now() - start) / 1000, longest);
      setElapsed(seconds);
      if (seconds < longest) frame.current = requestAnimationFrame(tick);
    };
    tick();
  }

  const status = elapsed === null ? "" : !running ? copy.done : elapsed >= copy.after.seconds ? copy.waiting : "";

  return (
    <div className="card reveal mt-12 grid gap-x-12 gap-y-8 p-7 md:p-9 lg:grid-cols-[2fr_3fr]">
      <div>
        <h3 className="wide text-2xl font-bold">{copy.heading}</h3>
        <p className="mt-3 text-soft">{copy.intro}</p>
        <button onClick={run} disabled={running} className="btn btn-glow mt-6">{elapsed !== null && !running ? copy.again : copy.button}</button>
      </div>
      <div className="space-y-6 self-center">
        {lanes.map((lane) => {
          const time = Math.min(elapsed ?? 0, lane.seconds);
          const finished = elapsed !== null && elapsed >= lane.seconds;
          return (
            <div key={lane.label}>
              <div className="mb-2 flex justify-between gap-4">
                <span className="font-semibold">{lane.label}</span>
                <span className="text-soft tabular-nums">{finished || elapsed === null ? lane.result : `${time.toFixed(1)} s`}</span>
              </div>
              <div className="track" aria-hidden><div style={{ width: `${(time / lane.seconds) * 100}%` }} /></div>
            </div>
          );
        })}
        <p role="status" className="min-h-6 text-soft">{status}</p>
      </div>
    </div>
  );
}
