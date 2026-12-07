import type { Metadata } from "next";
import overrides from "@/data/meta-overrides.json";

/**
 * Final meta titles and descriptions per path, from the SEO team's meta-tag sheet
 * (data/meta-overrides.json). Applied last, so they win over page defaults and the keyword map.
 * /china-network is deliberately not in the file: the client specified its title.
 */
type MetaOverride = { title: string; description: string };

const data = overrides as Record<string, MetaOverride>;

export function withMetaOverride(path: string, base: Metadata): Metadata {
  const o = data[path];
  if (!o) return base;
  return {
    ...base,
    title: { absolute: o.title },
    description: o.description,
    ...(base.openGraph ? { openGraph: { ...base.openGraph, title: o.title, description: o.description } } : {}),
    ...(base.twitter ? { twitter: { ...base.twitter, title: o.title, description: o.description } } : {}),
  };
}
