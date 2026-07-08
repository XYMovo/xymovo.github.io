import type { CollectionEntry } from "astro:content";

export function postFilter({ data }: CollectionEntry<"posts">) {
  if (data.draft === true) return false;
  if (data.pubDatetime > new Date()) return false;
  return true;
}
