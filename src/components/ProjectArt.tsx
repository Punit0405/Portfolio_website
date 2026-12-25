import type { Art } from "@/data";

/** Small drawings in the site's own colours. They move when the card is hovered. */
export function ProjectArt({ art }: { art: Art }) {
  return <svg viewBox="0 0 400 200" preserveAspectRatio={["chat", "pages", "tokens"].includes(art) ? "xMidYMid meet" : art === "buildings" ? "xMidYMax slice" : "xMidYMid slice"} className={`art art-${art}`} aria-hidden>{drawings[art]}</svg>;
}

const lines = (x: number, y: number, widths: number[], gap = 14) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height="6" rx="3" className="mute" />);

/** Repeatable "random" window lights, so the server and browser draw the same picture. */
const lit = (n: number) => (n * 7919) % 11 < 4;
const towers = [{ x: 52, w: 58, h: 96 }, { x: 118, w: 74, h: 140 }, { x: 200, w: 60, h: 112 }, { x: 268, w: 80, h: 156 }];

const drawings: Record<Art, React.ReactNode> = {
  chat: (
    <>
      <g className="a1"><rect x="196" y="24" width="150" height="40" rx="16" className="f3" />{lines(214, 41, [112])}</g>
      <g className="a2">
        <rect x="54" y="80" width="200" height="38" rx="12" className="glass" />
        <circle cx="76" cy="99" r="7" className="f1" /><path d="M96 99H232" className="flow" />
        <circle cx="286" cy="99" r="17" className="ring" /><path d="M279 99l5 6 10-12" className="tick" />
      </g>
      <g className="a3"><rect x="54" y="134" width="214" height="48" rx="16" className="f2" />{lines(72, 148, [170, 118])}</g>
    </>
  ),
  buildings: (
    <>
      {towers.map((t, k) => (
        <g key={k}>
          <rect x={t.x} y={200 - t.h} width={t.w} height={t.h + 10} rx="6" className="glass" />
          {Array.from({ length: Math.floor((t.w - 12) / 16) * Math.floor((t.h - 10) / 20) }, (_, i) => {
            const cols = Math.floor((t.w - 12) / 16);
            const n = i + k * 37 + 1;
            return <rect key={i} x={t.x + 9 + (i % cols) * 16} y={200 - t.h + 12 + Math.floor(i / cols) * 20} width="9" height="11" rx="2"
              className={lit(n) ? `window f${(n % 3) + 1}` : "mute"} style={{ animationDelay: `${(n % 7) * 0.35}s` }} />;
          })}
        </g>
      ))}
    </>
  ),
  payments: (
    <>
      <path d="M-10 60C90 20 130 150 230 100S360 50 420 90" className="flow" /><path d="M-10 150C80 180 150 60 240 130S360 170 420 130" className="flow slow" />
      <g className="lift"><rect x="118" y="46" width="164" height="104" rx="14" className="solid" /><rect x="136" y="70" width="26" height="20" rx="4" className="f1" />{lines(136, 116, [84, 48], 13)}<circle cx="246" cy="124" r="11" className="f2" /><circle cx="260" cy="124" r="11" className="f3 half" /></g>
    </>
  ),
  pages: (
    <>
      <g className="a1"><rect x="60" y="40" width="130" height="150" rx="10" className="solid" /><rect x="72" y="52" width="106" height="44" rx="6" className="f2" />{lines(72, 108, [106, 88, 96, 60])}</g>
      <g className="a2"><rect x="150" y="26" width="150" height="150" rx="10" className="solid" /><rect x="162" y="38" width="58" height="58" rx="6" className="f1" /><rect x="230" y="38" width="58" height="58" rx="6" className="f3" />{lines(162, 110, [126, 98, 112])}</g>
    </>
  ),
  tokens: (
    <>
      {[[36, 92, 1], [134, 46, 2], [186, 74, 3], [266, 98, 1], [36, 58, 3], [100, 110, 1], [216, 40, 2], [262, 102, 3], [36, 104, 2], [146, 70, 3], [222, 88, 1]].map(([x, w, c], i) => (
        <g key={i} className="token" style={{ animationDelay: `${i * 0.12}s` }}>
          <rect x={x} y={34 + Math.floor(i / 4) * 48} width={w} height="34" rx="8" className={`f${c}`} />
          <rect x={x + 12} y={48 + Math.floor(i / 4) * 48} width={w - 24} height="6" rx="3" className="mute" />
        </g>
      ))}
    </>
  ),
  vectors: (
    <>
      {[40, 80, 120, 160].map((y) => <path key={y} d={`M0 ${y}H400`} className="grid-line" />)}
      {[50, 100, 150, 200, 250, 300, 350].map((x) => <path key={x} d={`M${x} 0V200`} className="grid-line" />)}
      <path d="M184 137A74 74 0 0 0 158 97" className="arc" />
      <path d="M100 160L316 96" className="v1" /><g className="swing"><path d="M100 160L214 34" className="v2" /><circle cx="214" cy="34" r="8" className="s2" /></g>
      <circle cx="316" cy="96" r="8" className="s1" /><circle cx="100" cy="160" r="6" className="s3" />
    </>
  ),
};
