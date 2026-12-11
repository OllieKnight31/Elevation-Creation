// Hook: a REAL image or logo plus one big word at frame 0, underlined on the spoken word, with an optional keyword block.
import React from "react";
import { Img } from "remotion";
import { EMBER, asset } from "./core";
import { Word, BlockWord } from "./type";
import { PenUnderline } from "./pen";

export const HookImageWord: React.FC<{
  t: number; src: string; word: string; wordAt?: number; punchAt?: number; sub?: string; subAt?: number; underlineAt?: number;
  imgSize?: number; imgY?: number; imgW?: number; imgH?: number; wordY?: number; wordSize?: number; subY?: number; wobble?: boolean;
}> = ({ t, src, word, wordAt = 0, punchAt, sub, subAt, underlineAt, imgSize = 160, imgY = 268, imgW, imgH, wordY = 430, wordSize = 250, subY = 780, wobble = true }) => {
  const w = imgW ?? imgSize, h = imgH ?? imgSize;
  return (
    <>
      <Img src={asset(src)} style={{ position: "absolute", left: 540 - w / 2, top: imgY, width: w, height: h, objectFit: "contain", transform: wobble ? `rotate(${4 * Math.sin(t * 2.2)}deg) scale(${1 + 0.03 * Math.sin(t * 3)})` : undefined }} />
      <Word text={word} t={t} at={wordAt} y={wordY} size={wordSize} punchAt={punchAt} />
      {underlineAt !== undefined && <PenUnderline t={t} at={underlineAt} x0={250} y0={wordY + wordSize + 20} x1={830} y1={wordY + wordSize + 10} bend={14} color={EMBER} w={14} />}
      {sub && subAt !== undefined && <BlockWord text={sub} t={t} at={subAt} x={540} y={subY} />}
    </>
  );
};
