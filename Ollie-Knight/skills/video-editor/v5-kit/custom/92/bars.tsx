// Reel 92: plain grey text bars (an abstract page, no code), optional ember pen ring + "WEAK SPOT" tag landing on given bars.
import React from "react";
import { CustomProps } from "../../src/Section";
import { Card, PenCircle, BlockWord, popT, lin, EMBER, DIM } from "../../kit";

type Row = { w: number };
export default (({ t, props }) => {
  const { x = 140, y = 330, w = 800, rows = [] as Row[], gap = 62, at = 0, hits = [] as { row: number; at: number; label?: string }[], scanFrom, scanTo, title } = props;
  const h = rows.length * gap + 70;
  const scanY = scanFrom !== undefined ? lin(t, scanFrom, scanTo, 0, 1) : -1;
  return (
    <Card x={x} y={y} w={w} h={h} radius={18}>
      {title && <div style={{ position: "absolute", left: 40, top: 14, fontFamily: "Archivo", fontWeight: 900, fontSize: 30, color: "#0B1A20", letterSpacing: 1 }}>{title}</div>}
      {rows.map((r: Row, i: number) => {
        const e = popT(t, at + i * 0.04, 260, 18);
        return <div key={i} style={{ position: "absolute", left: 40, top: 60 + i * gap, width: r.w * e, height: 22, borderRadius: 11, background: "#C9D1D4" }} />;
      })}
      {scanY >= 0 && scanY < 1 && <div style={{ position: "absolute", left: 0, top: 50 + scanY * (h - 60), width: w, height: 6, background: EMBER, opacity: 0.8 }} />}
      {hits.map((hh: any, k: number) => (
        <React.Fragment key={k}>
          <PenCircle t={t} at={hh.at} cx={40 + rows[hh.row].w / 2} cy={71 + hh.row * gap} rx={rows[hh.row].w / 2 + 30} ry={34} seed={k + 2} vw={w} vh={h} w={8} />
          {hh.label && <BlockWord text={hh.label} t={t} at={hh.at + 0.08} x={Math.min(w - 130, 80 + rows[hh.row].w)} y={71 + hh.row * gap - 40} size={34} rot={-4} />}
        </React.Fragment>
      ))}
    </Card>
  );
}) as React.FC<CustomProps>;
