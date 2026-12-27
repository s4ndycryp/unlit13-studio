// Opening card for folklore videos (user, 27 Dec: "a threat level card at the start"): who it is, where it's from, how dangerous it is. Our own look.
// <ThreatCard name="EL SILBÓN" aka="THE WHISTLER" place="VENEZUELA" level={9} word="DEADLY" from={at "threat"} hit={at the number} until={first line's end} />
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, ease } from "./Stage";

const FACE = `@font-face{font-family:"MB";src:url(${staticFile("fonts/Montserrat-900.ttf")});font-weight:900}`;
const heat = (i: number) => ["#ffd23c", "#ffd23c", "#ffc02e", "#ffa826", "#ff8d22", "#ff7020", "#ff5222", "#ff3a28", "#ff2430", "#ff0f3a"][i];
export const ThreatCard: React.FC<{ name: string; aka: string; place: string; level: number; word: string; from: number; hit: number; until: number }> = ({ name, aka, place, level, word, from, hit, until }) => {
  const t = useCurrentFrame() / 30; if (t >= until) return null;
  const n = t >= hit ? level : Math.floor(level * clamp((t - from) / Math.max(0.2, hit - from))), a = Math.max(0, t - hit), slam = t >= hit ? 1 + 0.55 * Math.exp(-a * 16) : 1, out = ease((until - t) / 0.12);
  const jolt = t >= hit ? 14 * Math.exp(-a * 11) * Math.sin(a * 95) : 0, on = t >= hit, up = ease((t - from + 0.25) / 0.2);
  const edge = on ? "#ff2430" : "#ffd23c", ink = "#120a14", text: React.CSSProperties = { fontFamily: "MB", fontWeight: 900, textAlign: "center", lineHeight: 1 };
  return (
    <AbsoluteFill style={{ opacity: out, transform: `translate(${jolt}px, ${jolt * 0.6}px)` }}>
      <style>{FACE}</style>
      <div style={{ position: "absolute", left: 26, right: 26, top: 120, bottom: 520, border: `12px solid ${edge}`, borderRadius: 34, boxShadow: `0 0 0 6px ${ink}, inset 0 0 0 6px ${ink}` }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 158, padding: "26px 10px 24px", background: "rgba(18,10,20,.86)", borderRadius: 20 }}>
        <div style={{ ...text, fontSize: Math.min(136, 1240 / name.length), color: "#fff" }}>{name}</div>
        <div style={{ ...text, fontSize: 46, color: "#ffd23c", marginTop: 14 }}>{aka} · {place}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1090, height: 276, background: "rgba(18,10,20,.9)", borderRadius: 20, opacity: up, transform: `translateY(${(1 - up) * 60}px)` }}>
        <div style={{ ...text, position: "absolute", left: 32, top: 30, fontSize: 58, color: "#fff" }}>THREAT LEVEL</div>
        <div style={{ ...text, position: "absolute", left: 32, top: 212, fontSize: 40, color: edge, opacity: on ? 1 : 0 }}>{word}</div>
        <div style={{ position: "absolute", left: 32, top: 112, display: "flex", gap: 8 }}>
          {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ width: 55, height: 80, borderRadius: 10, border: "4px solid #000", background: i < n ? heat(i) : "#3a3040" }} />)}
        </div>
        <div style={{ ...text, position: "absolute", right: 22, width: 250, top: 62, fontSize: 170, color: on ? "#ff2430" : "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", transform: `scale(${slam})` }}>{n}<span style={{ fontSize: 64, color: "#fff" }}>/10</span></div>
      </div>
    </AbsoluteFill>
  );
};
