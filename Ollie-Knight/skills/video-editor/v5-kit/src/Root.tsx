import React from "react";
import { Composition } from "remotion";
import { Section, SectionProps } from "./Section";

const EMPTY: SectionProps = { spec: { reel: "92", t0: 0, t1: 3, items: [] }, words: [], cuts: [] };
export const Root: React.FC = () => (
  <Composition id="Section" component={Section as any} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={EMPTY as any}
    calculateMetadata={({ props }: any) => ({ durationInFrames: Math.max(1, Math.round((props.spec.t1 - props.spec.t0) * 30)) })} />
);
