// The Bench — change the words on a design and get new artwork back.
//
// Roastify matches a layer by the NAME a person typed in Design Studio, and
// publishes no way to ask which names a design has. So the design file answers
// that here, in the browser: drop the export, read the names, edit the words.
// The file is never uploaded and never leaves the page.

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Wand2, Upload, AlertTriangle, ImageDown, Loader2, ExternalLink } from "lucide-react";
import {
  artworkStatus,
  generateArtwork,
  listMyProducts,
  type ArtworkField,
  type MyProduct,
} from "../lib/mcp";
import { editable, parseDesign, type DesignDoc, type DesignLayer } from "../lib/design";
import PanelMap from "./PanelMap";
import { useTour } from "@tollbooth-dpyc/web/react";
import { useT, type Translate } from "../i18n";
import { tour } from "../lib/tour/targets";

const card = "rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900";

/** Upstream never published its status words; treat only the clear ones as final. */
const DONE = new Set(["COMPLETED", "COMPLETE", "SUCCEEDED", "SUCCESS", "DONE", "READY", "FINISHED"]);
const FAILED = new Set(["FAILED", "FAILURE", "ERROR", "CANCELED", "CANCELLED"]);

type Job =
  | { kind: "idle" }
  | { kind: "working"; jobId: string; status: string }
  | { kind: "ready"; url: string }
  | { kind: "failed"; why: string };

/** A problem to show, as the key of its words, so it follows a change of language. */
type Problem = Parameters<Translate>[0] | "";

export default function BenchPage() {
  const t = useT();
  useTour("bench");
  const [params, setParams] = useSearchParams();
  const [designs, setDesigns] = useState<MyProduct[]>([]);
  const [doc, setDoc] = useState<DesignDoc | null>(null);
  const [fileName, setFileName] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [job, setJob] = useState<Job>({ kind: "idle" });
  const [problem, setProblem] = useState<Problem>("");
  const fileRef = useRef<HTMLInputElement>(null);

  const chosen = params.get("design") ?? "";

  useEffect(() => {
    listMyProducts({ limit: 50 })
      .then((r) => setDesigns(r.products ?? []))
      .catch(() => setDesigns([]));
  }, []);

  const fields = useMemo(() => (doc ? editable(doc) : []), [doc]);

  // Which layers carry a value that prints somewhere else too.
  const repeated = useMemo(() => {
    if (!doc) return new Map<string, DesignLayer[]>();
    const m = new Map<string, DesignLayer[]>();
    for (const d of doc.duplicates) for (const l of d.layers) m.set(l.id, d.layers);
    return m;
  }, [doc]);

  async function onFile(f: File) {
    setProblem("");
    try {
      const parsed = parseDesign(JSON.parse(await f.text()));
      if (!parsed.layers.length) {
        setProblem("views.bench.noText");
        return;
      }
      setDoc(parsed);
      setFileName(f.name);
      const seed: Record<string, string> = {};
      for (const l of editable(parsed)) seed[l.name] = l.text;
      setValues(seed);
    } catch {
      setProblem("views.bench.unreadable");
    }
  }

  async function make() {
    if (!chosen) {
      setProblem("views.bench.pickDesign");
      return;
    }
    const payload: ArtworkField[] = fields
      .filter((l) => values[l.name] !== undefined && values[l.name] !== l.text)
      .map((l) => ({ fieldId: l.name, type: l.type === "image" ? "image" : "text", value: values[l.name] }));

    if (!payload.length) {
      setProblem("views.bench.changeFirst");
      return;
    }
    setProblem("");
    try {
      const r = await generateArtwork({
        productId: chosen,
        fields: payload,
        clientReqId: `bench-${chosen}-${Date.now()}`,
      });
      if (!r.success || !r.job_id) {
        setJob({ kind: "failed", why: r.error ?? t("views.bench.notStarted") });
        return;
      }
      setJob({ kind: "working", jobId: r.job_id, status: r.status ?? "" });
    } catch (e) {
      setJob({ kind: "failed", why: (e as Error).message });
    }
  }

  // Poll while it renders. Checking costs nothing, so this simply waits.
  useEffect(() => {
    if (job.kind !== "working") return;
    let live = true;
    const tick = async () => {
      try {
        const s = await artworkStatus(job.jobId);
        if (!live) return;
        const word = (s.status ?? "").toUpperCase();
        if (DONE.has(word) && s.artwork_url) setJob({ kind: "ready", url: s.artwork_url });
        else if (FAILED.has(word)) setJob({ kind: "failed", why: s.error ?? t("views.bench.endedAs", { status: s.status ?? word }) });
        else setJob({ kind: "working", jobId: job.jobId, status: s.status ?? word });
      } catch {
        /* keep waiting; a hiccup is not a verdict */
      }
    };
    const id = window.setInterval(tick, 4000);
    return () => {
      live = false;
      window.clearInterval(id);
    };
  }, [job]);

  return (
    <div className="mx-auto max-w-[90rem] px-4 py-6">
      <header className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-semibold tracking-tight">{t("views.bench.title")}</h1>
        <select
          value={chosen}
          onChange={(e) => setParams(e.target.value ? { design: e.target.value } : {})}
          aria-label={t("views.bench.which")}
          className="rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          {...tour("bench.picker")}
        >
          <option value="">{t("views.bench.choose")}</option>
          {designs.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title ?? d.id}
            </option>
          ))}
        </select>
        <div className="ml-auto" {...tour("bench.file")}>
          <button
            onClick={() => fileRef.current?.click()}
            title={t("views.bench.fileTitle")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-sm transition-colors hover:bg-stone-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <Upload className="h-4 w-4" />
            {fileName ? t("views.bench.changeFile") : t("views.bench.openFile")}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onFile(f);
            }}
          />
        </div>
      </header>

      {!doc && (
        <div className={`${card} p-8 text-center`}>
          <Wand2 className="mx-auto mb-3 h-8 w-8 text-stone-300 dark:text-zinc-700" />
          <p className="text-sm text-stone-600 dark:text-zinc-400">
            {t("views.bench.openHint")}
          </p>
          <p className="mt-2 text-xs text-stone-400 dark:text-zinc-500">
            {t("views.bench.exportHint")}
          </p>
        </div>
      )}

      {doc && (
        <div className="space-y-5">
          <div {...tour("bench.map")}><PanelMap doc={doc} highlight={[...repeated.keys()]} /></div>

          {doc.duplicates.length > 0 && (
            <div className="flex gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm dark:border-amber-500/30 dark:bg-amber-500/10">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                {doc.duplicates.map((d) => (
                  <p key={d.text} className="text-amber-900 dark:text-amber-200">
                    {repeatedLine(t, d.text.slice(0, 46), d.layers)}
                  </p>
                ))}
              </div>
            </div>
          )}

          <section className={`${card} p-4`} {...tour("bench.fields")}>
            <h2 className="mb-3 text-sm font-semibold">{t("views.bench.says")}</h2>

            {!fields.length && (
              <div className="rounded-lg border border-dashed border-stone-300 p-4 text-sm dark:border-zinc-700">
                <p className="text-stone-600 dark:text-zinc-400">
                  {t("views.bench.nothing")}
                </p>
                <p className="mt-1 text-xs text-stone-400 dark:text-zinc-500">
                  {t("views.bench.nameLayer")}
                </p>
              </div>
            )}

            <div className="space-y-3">
              {fields.map((l) => (
                <label key={l.id} className="block">
                  <span className="mb-1 flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    {l.name}
                    {l.panel && <span className="text-stone-400 dark:text-zinc-600">{l.panel}</span>}
                    {repeated.has(l.id) && (
                      <span
                        title={t("views.bench.alsoPrints", { count: repeated.get(l.id)!.length - 1 })}
                        className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {repeated.get(l.id)!.length}×
                      </span>
                    )}
                  </span>
                  <input
                    value={values[l.name] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [l.name]: e.target.value }))}
                    className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-amber-400 dark:border-zinc-800 dark:bg-zinc-950"
                  />
                </label>
              ))}
            </div>

            {fields.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={make}
                  disabled={job.kind === "working"}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-amber-600 disabled:opacity-50"
                  {...tour("bench.make")}
                >
                  <Wand2 className="h-4 w-4" />
                  {t("views.bench.make")}
                </button>

                {job.kind === "working" && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-stone-500 dark:text-zinc-400">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("views.bench.making")}
                  </span>
                )}
                {job.kind === "ready" && (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 dark:text-green-400"
                  >
                    <ImageDown className="h-4 w-4" />
                    {t("views.bench.ready")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {job.kind === "failed" && (
                  <span className="text-sm text-red-700 dark:text-red-400">{job.why}</span>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {problem && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {t(problem)}
        </p>
      )}
    </div>
  );
}

/** "“Our story” prints in 3 places: FRONT, BACK." — the panels only when the design names them. */
function repeatedLine(t: Translate, text: string, layers: DesignLayer[]): string {
  const panels = [...new Set(layers.map((l) => l.panel).filter(Boolean))];
  const count = layers.length;
  return panels.length
    ? t("views.bench.repeatedOn", { text, count, panels: panels.join(", ") })
    : t("views.bench.repeated", { text, count });
}
