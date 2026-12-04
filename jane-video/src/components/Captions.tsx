import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, MONTSERRAT, clamp } from "./fx";

// Palabras que se resaltan en naranja
const KEYWORDS =
  /^(1978|1979|14|jane|jefferson|starship|grace|slick|marty|balin|kantner|mickey|thomas|aynsley|dunbar|journey|craig|chaquico|freiberg|mcpherson|billboard|freedom|point|zero|wet|hot|american|summer|gta|iv|rock|band|orange|cassidy|muerta|exnovia|nunca)$/i;

type Chunk = { words: string[]; start: number; end: number };

const splitChunks = (text: string, total: number): Chunk[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const groups: string[][] = [];
  let cur: string[] = [];
  words.forEach((w) => {
    cur.push(w);
    const punct = /[.,:;?!…]$/.test(w);
    if (cur.length >= 3 || punct) {
      groups.push(cur);
      cur = [];
    }
  });
  if (cur.length) groups.push(cur);

  // peso por caracteres + pausa extra en puntuación
  const weights = groups.map(
    (g) => g.join(" ").length + (/[.…?!]$/.test(g[g.length - 1]) ? 8 : 2),
  );
  const sum = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  return groups.map((g, i) => {
    const start = (acc / sum) * total;
    acc += weights[i];
    return { words: g, start, end: (acc / sum) * total };
  });
};

export const Captions: React.FC<{
  text: string;
  durationInFrames: number;
  bottom?: number;
}> = ({ text, durationInFrames, bottom = 330 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // dejamos un pequeño margen al final para que no se corte
  const chunks = splitChunks(text, durationInFrames * 0.97);
  const idx = chunks.findIndex((c) => frame >= c.start && frame < c.end);
  if (idx === -1) return null;
  const chunk = chunks[idx];
  const local = frame - chunk.start;
  const len = chunk.end - chunk.start;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 22px",
        fontFamily: MONTSERRAT,
        fontWeight: 900,
        fontSize: 78,
        lineHeight: 1.08,
        textTransform: "uppercase",
        textAlign: "center",
      }}
    >
      {chunk.words.map((w, i) => {
        const wStart = (i / chunk.words.length) * len * 0.6;
        const s = spring({
          frame: local - wStart,
          fps,
          config: { damping: 12, mass: 0.5 },
        });
        const clean = w.replace(/[.,:;?!…¿¡]/g, "");
        const isKey = KEYWORDS.test(clean);
        const active = local >= wStart;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: isKey ? C.orange : C.cream,
              opacity: active ? interpolate(s, [0, 0.3], [0, 1], clamp) : 0,
              scale: String(interpolate(s, [0, 1], [0.4, 1])),
              translate: `0px ${interpolate(s, [0, 1], [40, 0])}px`,
              rotate: `${interpolate(s, [0, 1], [i % 2 ? 6 : -6, 0])}deg`,
              textShadow: `0 6px 0 #000, 0 0 30px ${
                isKey ? C.orange + "aa" : "#000"
              }, 4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
