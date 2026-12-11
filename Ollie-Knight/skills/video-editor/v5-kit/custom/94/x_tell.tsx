// Reel 94 explainer (2026-12-10, idea: you just tell Claude the look you want in your own words). One big plain speech
// bubble (not an app window) spans the panel; the request types itself out letter by letter in big heavy caps, the real
// Claude mark sits on the bubble's corner. The real theme it asks for follows in the next item.
// props: at, out, text, typeAt, typeEnd, logo (default true)
import React from "react";
import { CustomProps } from "../../src/Section";
import { Wrap, LogoTile, lin, popT, INK, RUST, EMBER, HEAVY } from "./xkit";

export default (({ t, props: p }) => {
  const at: number = p.at, text: string = p.text ?? "MAKE IT LOOK BLOCKY";
  const n = Math.round(lin(t, p.typeAt ?? at + 0.15, p.typeEnd ?? at + 0.9, 0, text.length));
  const bs = popT(t, at, 280, 15);
  const caret = Math.floor(t * 3) % 2 === 0 && n < text.length;
  return (
    <Wrap t={t} at={at} out={p.out} push={0.02}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(540 520) scale(${bs}) translate(-540 -520)`}>
          <path d="M 120 300 h 840 a 40 40 0 0 1 40 40 v 300 a 40 40 0 0 1 -40 40 h -560 l -110 90 v -90 h -170 a 40 40 0 0 1 -40 -40 v -300 a 40 40 0 0 1 40 -40 z"
            fill={INK} stroke={EMBER} strokeWidth={8} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 130, top: 330, width: 820, height: 320, display: "flex", alignItems: "center", justifyContent: "center",
        textAlign: "center", ...HEAVY, fontSize: 96, lineHeight: 1.05, color: RUST, opacity: Math.min(1, bs * 2) }}>
        <span>{text.slice(0, n)}<span style={{ opacity: caret ? 1 : 0, color: EMBER }}>|</span></span>
      </div>
      {p.logo !== false && LogoTile("shared/logos/claude.icon.svg", 950, 300, 110, popT(t, at + 0.1), 6)}
    </Wrap>
  );
}) as React.FC<CustomProps>;
