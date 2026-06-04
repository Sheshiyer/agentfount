export type IdPrefix =
  | "ten"
  | "tm"
  | "inv"
  | "key"
  | "topic"
  | "feed"
  | "src"
  | "rule"
  | "item"
  | "emb"
  | "snap"
  | "bundle"
  | "bf"
  | "widget"
  | "run"
  | "job"
  | "receipt"
  | "wh"
  | "delivery"
  | "usage";

export type IdFactory = (prefix: IdPrefix) => string;

export function createId(prefix: IdPrefix): string {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "")}`;
}

export function isoNow(): string {
  return new Date().toISOString();
}
