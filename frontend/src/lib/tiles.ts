// Roastify's decoration on the shared wallet: roast-level names by amount,
// and a ⏳ when a tranche expires within a day.

import type { CreditTranche } from "@tollbooth-dpyc/web";
import type { DecorateTile, DecorateTranche } from "@tollbooth-dpyc/web/react";
import { tr as word } from "../i18n/index.ts";
import type { MessageKey } from "../i18n/en.ts";

const DAY_MS = 24 * 60 * 60 * 1000;

const LOOKS: Record<number, { name: MessageKey; emoji: string }> = {
  100: { name: "lib.tiles.greenBean", emoji: "🌱" },
  500: { name: "lib.tiles.city", emoji: "🫘" },
  1_000: { name: "lib.tiles.fullCity", emoji: "☕" },
  5_000: { name: "lib.tiles.frenchRoast", emoji: "🔥" },
  25_000: { name: "lib.tiles.theBag", emoji: "📦" },
};

function look(sats: number): { name: MessageKey; emoji: string } {
  return LOOKS[sats] ?? { name: "lib.tiles.houseBlend", emoji: "🫘" };
}

/** True when a tranche expires within 24 hours, including one already due. */
export function expiresWithin24h(expiresAt: string | null, now = Date.now()): boolean {
  if (!expiresAt) return false;
  const t = Date.parse(expiresAt);
  return Number.isFinite(t) && t - now <= DAY_MS;
}

export const decorateTile: DecorateTile = (sats) => {
  const { name, emoji } = look(sats);
  return { name: word(name), mark: emoji };
};

export const decorateTranche: DecorateTranche = (tr: CreditTranche) => {
  const { name, emoji } = look(tr.amount_sats);
  const mark = expiresWithin24h(tr.expires_at) ? `${emoji}⏳` : emoji;
  return { name: word(name), mark };
};
