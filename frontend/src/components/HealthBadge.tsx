"use client";

import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  environment: string;
  database: string;
};

type State =
  | { kind: "loading" }
  | { kind: "ok"; data: HealthResponse }
  | { kind: "error"; message: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function HealthBadge() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/health`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as HealthResponse;
        setState({ kind: "ok", data });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message = err instanceof Error ? err.message : "unknown error";
        setState({ kind: "error", message });
      });

    return () => controller.abort();
  }, []);

  if (state.kind === "loading") {
    return (
      <div className="rounded-full border border-orway-glow/20 px-4 py-2 text-xs text-orway-glow/60">
        Conectando con la API…
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <div className="rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs text-red-300">
        API offline · {state.message}
      </div>
    );
  }

  const { status, environment, database } = state.data;
  return (
    <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs text-emerald-200 flex items-center gap-3">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      API {status} · DB {database} · {environment}
    </div>
  );
}
