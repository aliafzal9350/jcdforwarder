import type { PageGuideData } from './types';
import { ukGuide } from './uk';
import { saudiArabiaGuide } from './saudi-arabia';
import { seaFreightGuide } from './sea-freight';
import { airFreightGuide } from './air-freight';

/** Long-form guides by page path. Pages with a guide render it instead of KeywordSeoContent. */
const GUIDES: Record<string, PageGuideData> = Object.fromEntries(
  [ukGuide, saudiArabiaGuide, seaFreightGuide, airFreightGuide].map((g) => [g.path, g])
);

export function getGuide(path: string): PageGuideData | undefined {
  return GUIDES[path];
}

export type { PageGuideData } from './types';
