"use client";
import { Fragment } from "react";
import { useCopy } from "@/lib/i18n";
import type { Lobe } from "@/lib/stage";
import { Emblem } from "./Logo";

// Looping explanations drawn in brushed metal and glass. Every element's resting style is the finished
// picture, so reduced motion and paused states still show something complete.
const at = (s: number) => ({ animationDelay: `${s}s` });

export function VisualDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="m-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#c9ccd2" /><stop offset="1" stopColor="#8f939b" /></linearGradient>
        <linearGradient id="m-left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c8088" /><stop offset="1" stopColor="#2b2d31" /></linearGradient>
        <linearGradient id="m-right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4b7bd" /><stop offset="1" stopColor="#4d5057" /></linearGradient>
        <linearGradient id="g-plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".26" /><stop offset=".5" stopColor="#fff" stopOpacity=".06" /><stop offset="1" stopColor="#fff" stopOpacity=".16" /></linearGradient>
        <linearGradient id="g-edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".5" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" stopOpacity=".6" /></linearGradient>
        <linearGradient id="m-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="420" y2="0"><stop offset="0" stopColor="#6d7178" /><stop offset=".3" stopColor="#f5f6f8" /><stop offset=".6" stopColor="#8d9199" /><stop offset="1" stopColor="#e6e8ec" /></linearGradient>
        <radialGradient id="g-glow"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}

const Flow = ({ p, d }: { p: string; d: number }) => (
  <><path d={p} className="wire" /><path d={p} pathLength={1} className="flow" style={at(d)} /></>
);

// isometric metal block, top face centred on (x, y)
function Block({ x, y, s = 15, h = 13, d }: { x: number; y: number; s?: number; h?: number; d: number }) {
  const w = s * 1.73, k = s;
  return (
    <g transform={`translate(${x} ${y})`} className="block" style={at(d)}>
      <ellipse cx="0" cy={h + 3} rx={w * 1.7} ry={k * 1.5} fill="url(#g-glow)" className="glow" style={at(d)} />
      <path d={`M${-w} 0L0 ${k}V${k + h}L${-w} ${h}Z`} fill="url(#m-left)" />
      <path d={`M${w} 0L0 ${k}V${k + h}L${w} ${h}Z`} fill="url(#m-right)" />
      <path d={`M0 ${-k}L${w} 0L0 ${k}L${-w} 0Z`} fill="url(#m-top)" stroke="#fff" strokeWidth=".6" />
    </g>
  );
}

// The three beats of an explanation; the active one lights up in step with the drawing (9 s loop).
const Steps = ({ items }: { items: string[] }) => <ol className="steps">{items.map((t, i) => <li key={t} className={`p${i + 1}`}>{t}</li>)}</ol>;

// Bare ERP rows on the left become a tree of things with meaning on the right.
const ROWS = [["10-4471", "P", "4.4"], ["10-4472", "P", "2"], ["20-0187", "R", ".35"], ["30-1102", "K", "12"], ["30-1105", "K", "1"]];
const TREE = [[372, 34], [312, 112], [434, 112], [262, 190], [362, 190]];
function Reader() {
  const { table, nodes, props, readSteps } = useCopy().t.vis;
  const y = (i: number) => 54 + i * 37;
  return (
    <>
      <svg viewBox="0 0 480 326" className="nine">
        <text x="2" y="20" className="dim">{table}</text>
        <rect x="0" y="32" width="158" height="190" rx="10" className="slab still" />
        {ROWS.map((r, i) => (
          <g key={r[0]}>
            {i > 0 && <path d={`M0 ${y(i) - 18.5}H158`} className="wire faint-line" />}
            <text x="12" y={y(i) + 5} className="code">{r[0]}</text><text x="88" y={y(i) + 5} className="code">{r[1]}</text><text x="146" y={y(i) + 5} textAnchor="end" className="code">{r[2]}</text>
            <rect x="1" y={y(i) - 17} width="156" height="35" fill="#fff" className="readrow" style={at(0.15 + i * 0.42)} />
          </g>
        ))}
        {TREE.map(([x, ty], i) => <Flow key={i} p={`M160 ${y(i)}C${200} ${y(i)} ${x - 60} ${ty - 4} ${x - 26} ${ty}`} d={2.5 + i * 0.28} />)}
        <g className="f2">
          {[[0, 1], [0, 2], [1, 3], [1, 4]].map(([a, b]) => <path key={`${a}${b}`} d={`M${TREE[a][0]} ${TREE[a][1] + 38}V${TREE[a][1] + 46}H${TREE[b][0]}V${TREE[b][1] - 16}`} className="wire strong-line" />)}
        </g>
        {TREE.map(([x, ty], i) => (
          <g key={i} className="f2" style={at(i * 0.16)}>
            <Block x={x} y={ty - 2} s={12} h={9} d={i === 3 ? 6 : 3 + i * 0.2} /><text x={x} y={ty + 33} textAnchor="middle">{nodes[i]}</text>
          </g>
        ))}
        <g className="f3">
          <path d="M262 230V252" className="wire strong-line" />
          <rect x="60" y="252" width="420" height="58" rx="12" className="slab still" />
          {props.map((t, i) => (
            <g key={t} className="f3" style={at(0.25 + i * 0.3)} transform={`translate(${[78, 188, 286, 386][i]} 281)`}>
              <circle cx="6" r="7" fill="url(#m-top)" /><path d="M2.6 .3L5.2 2.8L9.6-2.4" className="check thin" /><text x="19" y="4.8">{t}</text>
            </g>
          ))}
        </g>
      </svg>
      <Steps items={readSteps} />
    </>
  );
}

// One input changes, its way up the tree lights, then the whole tree and both totals are recalculated.
function Engine() {
  const { input, outs, calcSteps } = useCopy().t.vis;
  const low = [30, 84, 138, 192, 246, 300], mid = [57, 165, 273], hit = 1;
  const L = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`;
  const c = 2 * Math.PI * 41 * 0.75;
  return (
    <>
      <svg viewBox="0 0 480 326" className="nine calm">
        {low.map((x, i) => <path key={x} d={L(x, 232, mid[Math.floor(i / 2)], 166)} className="wire" />)}
        {mid.map((x) => <path key={x} d={L(x, 142, 165, 76)} className="wire" />)}
        <path d="M200 56H346M326 56V196H346" className="wire" />
        <g className="f2">
          <path d={L(low[hit], 232, mid[0], 166)} className="hot" /><path d={L(mid[0], 142, 165, 76)} className="hot" />
          <path d="M200 56H346M326 56V196H346" className="hot" />
        </g>
        <Flow p={L(low[hit], 232, mid[0], 166)} d={3} /><Flow p={L(mid[0], 142, 165, 76)} d={3.7} /><Flow p="M200 56H346" d={4.4} /><Flow p="M200 56H326V196H346" d={4.4} />
        {[[165, 52, 17, 14]].map(([x, y, s, h]) => <g key="root"><circle cx={x} cy={y + 6} r="38" className="ring f2" style={at(0.9)} /><Block x={x} y={y} s={s} h={h} d={6.9} /></g>)}
        {mid.map((x, i) => <g key={x}>{i === 0 && <circle cx={x} cy={157} r="30" className="ring f2" style={at(0.4)} />}<Block x={x} y={152} s={13} h={10} d={6.5} /></g>)}
        {low.map((x, i) => <g key={x}>{i === hit && <><circle cx={x} cy={247} r="25" className="ring" /><circle cx={x} cy={247} r="25" className="ping" /></>}<Block x={x} y={242} s={11} h={9} d={i === hit ? 0.1 : 6.1} /></g>)}
        <text x={low[hit]} y={294} textAnchor="middle">{input}</text>
        {outs.map((o, i) => (
          <g key={o} transform={`translate(410 ${i ? 196 : 66})`}>
            <circle r="58" fill="url(#g-glow)" className="glow" style={at(6.8)} />
            <circle r="51" className="dial" />
            <circle r="41" className="arc-track" strokeDasharray={`${c} 999`} transform="rotate(135)" />
            <circle r="41" className="arc" strokeDasharray={`${c * (i ? 0.56 : 0.78)} 999`} transform="rotate(135)" style={{ "--from": `${c * (i ? 0.14 : 0.2)}` } as React.CSSProperties} />
            <text textAnchor="middle" y="5" className="big">{o}</text>
          </g>
        ))}
      </svg>
      <Steps items={calcSteps} />
    </>
  );
}

// The answer in front, everything it stands on lined up behind it, one light through all of them.
function Xray() {
  const { result, from, ask } = useCopy().t.vis;
  const names = [result, from[2], from[0], from[1], from[3]];
  const pos = names.map((_, i) => [74 + i * 68, 206 - i * 31]);
  return (
    <svg viewBox="0 0 420 312">
      <path d={`M20 ${206 + 25}L${pos[4][0] + 46} ${pos[4][1] - 21}`} className="wire" />
      {[4, 3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${pos[i][0]} ${pos[i][1]})`}>
          <g transform="matrix(.88 .4 0 1 0 0)" className="sheet-g" style={at(0.3 + i * 0.5)}>
            <rect x="-50" y="-44" width="100" height="88" rx="9" className={i ? "slab" : "slab front"} style={at(0.3 + i * 0.5)} />
            <text x="-39" y="-22" className={i ? "" : "big"}>{names[i]}</text>
            {[0, 1, 2].map((k) => <rect key={k} x="-39" y={4 + k * 11} width={[62, 44, 54][(k + i) % 3]} height="3.5" rx="1.75" fill="#fff" opacity={i ? 0.28 : 0.55} />)}
          </g>
          <circle r="4.5" className="gem" style={at(0.3 + i * 0.5)} />
        </g>
      ))}
      <path d={`M20 ${206 + 25}L${pos[4][0] + 46} ${pos[4][1] - 21}`} pathLength={1} className="flow long" style={at(0.2)} />
      <path d="M210 198V262Q210 274 222 274H246" className="wire dash" />
      <path transform="translate(262 274) scale(.8)" d="M0-10A10 10 0 0 0 10 0A10 10 0 0 0 0 10A10 10 0 0 0-10 0A10 10 0 0 0 0-10Z" fill="url(#m-top)" />
      <text x="278" y="278.5">{ask}</text>
    </svg>
  );
}

const gem = "M0-9L9 0L0 9L-9 0Z";
function Branch() {
  const { main, branch, effect, approve, branchSteps } = useCopy().t.vis;
  const out = "M92 214C146 214 130 100 184 100H262", back = "M262 100C316 100 300 214 340 214";
  return (
    <>
    <svg viewBox="0 14 420 262" className="nine">
      <path d="M8 214H412" className="rail-line" /><path d="M8 214H412" pathLength={1} className="flow slow" />
      {[34, 64, 92].map((x) => <path key={x} transform={`translate(${x} 214)`} d={gem} fill="url(#m-top)" />)}
      <path d={out} className="wire" /><path d={back} className="wire dash" />
      <path d={out} pathLength={1} className="draw" style={at(0.2)} /><path d={back} pathLength={1} className="draw f3" />
      {[186, 222, 258].map((x, i) => (
        <g key={x} transform={`translate(${x} 100)`}><circle r="22" fill="url(#g-glow)" className="glow" style={at(1.1 + i * 0.35)} /><path d={gem} transform="scale(1.1)" fill="url(#m-top)" className="block" style={at(1.1 + i * 0.35)} /></g>
      ))}
      <g className="f2">
        <rect x="122" y="26" width="200" height="36" rx="10" className="slab still" /><text x="222" y="49" textAnchor="middle">{effect}</text><path d="M222 62V84" className="wire" />
      </g>
      <text x="222" y="140" textAnchor="middle" className="dim">{branch}</text>
      <g className="f3" style={at(1.1)}>
        <circle cx="340" cy="214" r="26" fill="url(#g-glow)" /><circle cx="340" cy="214" r="12.5" fill="url(#m-top)" /><path d="M334.6 214.3L338.6 218.2L345.8 210.2" className="check mid" />
      </g>
      <text x="8" y="250">{main}</text><text x="340" y="250" textAnchor="middle" className="f3">{approve}</text>
    </svg>
    <Steps items={branchSteps} />
    </>
  );
}

const SPARKS = ["M0 17C8 15 12 18 20 13S34 15 42 9S60 11 68 6S80 7 88 3", "M0 10L8 14L16 5L24 16L32 8L40 13L48 4L56 15L64 9L72 12L80 5L88 10", "M0 6C10 5 16 10 26 9S42 15 52 12S70 16 88 13", "M0 16H14V13H30V11H46V12H60V8H74V5H88", "M0 13C6 5 14 4 20 10S32 19 40 12S54 3 62 8S78 14 88 6", "M0 5C12 7 18 14 30 12S50 5 60 9S76 15 88 11", "M0 11H20L26 4L33 17L39 11H58L64 6L70 14L75 11H88"];
function Sources() {
  const { sources } = useCopy().t.vis;
  return (
    <ul className="feeds">
      {sources.map(([name, what], i) => (
        <li key={name} style={{ "--i": i } as React.CSSProperties}>
          <p><b>{name}</b> <span>{what}</span></p>
          <svg viewBox="-2 -2 94 24" className="spark"><path d={SPARKS[i]} className="under" /><path d={SPARKS[i]} pathLength={1} className="over" /></svg>
          <svg viewBox="0 0 20 20" className="ok"><circle cx="10" cy="10" r="8.5" /><path d="M6.4 10.3L9 12.8L13.8 7.6" pathLength={1} /></svg>
        </li>
      ))}
    </ul>
  );
}

const MAP: Record<Lobe, () => React.ReactNode> = { temporal: Reader, parietal: Engine, occipital: Xray, frontal: Branch, cerebellum: Sources };
export function Visual({ lobe }: { lobe: Lobe }) {
  const V = MAP[lobe];
  return <div className={`vis ${lobe === "cerebellum" ? "list" : ""}`} aria-hidden={lobe !== "cerebellum"}><V /></div>;
}

const ICONS: Record<string, string> = {
  agent: "M12 3V6M7 6H17A3 3 0 0 1 20 9V16A3 3 0 0 1 17 19H7A3 3 0 0 1 4 16V9A3 3 0 0 1 7 6ZM9 11V13.5M15 11V13.5M1.5 11V14M22.5 11V14",
  person: "M12 11.5A4 4 0 1 0 12 3.5A4 4 0 0 0 12 11.5ZM4 20.5C4.6 16.8 7.8 14.8 12 14.8S19.4 16.8 20 20.5",
  erp: "M12 3C16.4 3 20 4.3 20 6S16.4 9 12 9S4 7.7 4 6S7.6 3 12 3ZM4 6V18C4 19.7 7.6 21 12 21S20 19.7 20 18V6M4 12C4 13.7 7.6 15 12 15S20 13.7 20 12",
  rate: "M3 17L9 11L13 15L21 6M15.5 6H21V11.5",
  power: "M13 2.5L5 13.5H11L10 21.5L19 9.5H12.5Z",
  metal: "M7 8H17L21 17H3ZM7 8L9.5 5H19.5L17 8M19.5 5L22.5 12.5L21 17",
};
function Node({ kind, name, note, side }: { kind: string; name: string; note: string; side: string }) {
  return (
    <li className="port" data-port={side}>
      <i>{kind === "emblem" ? <Emblem /> : <svg viewBox="0 0 24 24"><path d={ICONS[kind]} /></svg>}</i>
      <p><b>{name}</b><span>{note}</span></p>
    </li>
  );
}
// A layer, not a pipeline: agents above, what BrainArts rests on below. The 3D scene seats the brain in [data-brain] and draws the light.
export function LayerMap() {
  const { layer: l } = useCopy().t;
  return (
    <div className="layer-map">
      <ul>{l.top.map(([k, n, d]) => <Node key={n} kind={k} name={n} note={d} side="top" />)}</ul>
      <div data-brain className="seat"><span>{l.ask} ↓</span><span>{l.answer} ↑</span><span>{l.read} ↑</span></div>
      <ul>{l.bottom.map(([k, n, d]) => <Node key={n} kind={k} name={n} note={d} side="bottom" />)}</ul>
    </div>
  );
}
