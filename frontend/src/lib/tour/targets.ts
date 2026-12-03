// Every control a tour can point at, by name. A tour finds its element by
// `data-tour="<name>"` and nothing else.

export const TARGETS = [
  "welcome.title", "welcome.lede", "welcome.features",
  "shell.guide",
  "catalog.title", "catalog.coffees", "catalog.packaging", "catalog.search", "catalog.refresh",
  "designs.list", "designs.open", "designs.refresh",
  "bench.picker", "bench.file", "bench.map", "bench.fields", "bench.make",
  "account.language", "account.key", "account.tutorial",
] as const;

export type Target = (typeof TARGETS)[number];

export function tour(id: Target): { "data-tour": Target } {
  return { "data-tour": id };
}
