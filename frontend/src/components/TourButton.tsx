// "Show me on the page": replay this page's tour and go there.

import { useNavigate } from "react-router-dom";
import { useAppShell, useTourReplay } from "@tollbooth-dpyc/web/react";
import type { GuidedPage } from "../lib/guides";
import { useT } from "../i18n";

export default function TourButton({ page }: { page: GuidedPage }) {
  const { session } = useAppShell();
  const replay = useTourReplay();
  const navigate = useNavigate();
  const t = useT();
  const href = page === "catalog" ? "/" : `/${page}`;
  // The tour walks the signed-in page; a guest reads the guide instead.
  if (!session.signedIn) return null;
  return (
    <button
      type="button"
      title={t("ui.tour.walkMe")}
      onClick={() => { replay(page); navigate(href); }}
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-300 px-3 py-1.5 text-sm transition-colors hover:bg-stone-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
    >
      🧭 {t("ui.tour.showMe")}
    </button>
  );
}

