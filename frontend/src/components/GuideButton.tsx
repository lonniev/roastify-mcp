// The (?) in the top bar: the How-To for the page on screen.

import { Link, useLocation } from "react-router-dom";
import { tour } from "../lib/tour/targets";
import { guidePath, guidedFromPath } from "../lib/guides";
import { useT } from "../i18n";

export default function GuideButton() {
  const { pathname } = useLocation();
  const t = useT();
  const page = guidedFromPath(pathname);
  if (!page) return null;
  const label = t("ui.nav.help");
  return (
    <Link
      to={guidePath(page)}
      aria-label={label}
      title={label}
      {...tour("shell.guide")}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition-colors hover:bg-stone-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
    >
      ?
    </Link>
  );
}
