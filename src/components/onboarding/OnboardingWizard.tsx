"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnalyticsEvents, trackEvent } from "@/lib/analytics";
import type { Glp1Medication, OnboardingStepId } from "@/types/onboarding";

const STEPS: { id: OnboardingStepId; title: string }[] = [
  { id: "medication", title: "Your GLP-1 medication" },
  { id: "supplement", title: "Supplement to check" },
  { id: "summary", title: "Review" },
];

const MEDICATION_OPTIONS: { value: Glp1Medication; label: string }[] = [
  { value: "ozempic", label: "Ozempic (semaglutide)" },
  { value: "wegovy", label: "Wegovy (semaglutide)" },
  { value: "mounjaro", label: "Mounjaro (tirzepatide)" },
  { value: "zepbound", label: "Zepbound (tirzepatide)" },
  { value: "other", label: "Other / prefer not to say" },
];

/**
 * Minimal multi-step funnel — mirrors how you would instrument a long wizard:
 * - one Client Component boundary
 * - explicit step ids for analytics + reducers later
 * - guarded navigation (cannot advance without valid input)
 */
export function OnboardingWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [medication, setMedication] = useState<Glp1Medication | null>(null);
  const [supplementQuery, setSupplementQuery] = useState("");
  const completedRef = useRef(false);
  const funnelStartedRef = useRef(false);
  const lastStepRef = useRef<OnboardingStepId>(STEPS[0].id);

  const currentStep = STEPS[stepIndex] ?? STEPS[0];
  lastStepRef.current = currentStep.id;

  const canAdvance = useMemo(() => {
    if (currentStep.id === "medication") return medication !== null;
    if (currentStep.id === "supplement") return supplementQuery.trim().length >= 2;
    return true;
  }, [currentStep.id, medication, supplementQuery]);

  const goNext = useCallback(() => {
    if (!canAdvance) return;
    if (stepIndex < STEPS.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      trackEvent(AnalyticsEvents.FUNNEL_STEP_COMPLETED, {
        from_step: currentStep.id,
        to_step: STEPS[next]?.id ?? "summary",
      });
    }
  }, [canAdvance, currentStep.id, stepIndex]);

  const goBack = useCallback(() => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }, [stepIndex]);

  useEffect(() => {
    if (funnelStartedRef.current) return;
    funnelStartedRef.current = true;
    trackEvent(AnalyticsEvents.FUNNEL_STARTED, { entry: "onboarding_page" });
  }, []);

  useEffect(() => {
    trackEvent(AnalyticsEvents.FUNNEL_STEP_VIEWED, {
      step: currentStep.id,
      index: String(stepIndex),
    });
  }, [currentStep.id, stepIndex]);

  /**
   * Fires when the wizard unmounts without completion. In React 18 Strict Mode (dev),
   * you may see an extra abandon from the synthetic unmount — PostHog dedupes in prod.
   */
  useEffect(() => {
    return () => {
      if (completedRef.current) return;
      trackEvent(AnalyticsEvents.FUNNEL_ABANDONED, {
        last_step: lastStepRef.current,
      });
    };
  }, []);

  function finish() {
    completedRef.current = true;
    trackEvent(AnalyticsEvents.FUNNEL_STEP_COMPLETED, {
      from_step: "summary",
      to_step: "done",
    });
    alert(
      "Demo complete — in production this would call your API / agent and then redirect.",
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-10 sm:px-0 sm:py-14">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link href="/" className="text-sm text-foreground/60 hover:text-foreground">
          ← Back to home
        </Link>
        <span className="text-xs text-foreground/50">
          Step {stepIndex + 1} / {STEPS.length}
        </span>
      </div>

      <div
        className="mb-8 h-1.5 overflow-hidden rounded-full bg-foreground/10"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={stepIndex + 1}
        aria-label="Onboarding progress"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <h1 className="text-2xl font-semibold tracking-tight">{currentStep.title}</h1>
      <p className="mt-2 text-sm text-foreground/65">
        Instrumentation hooks are wired; swap in PostHog <code className="text-xs">capture</code>{" "}
        where noted in <code className="text-xs">src/lib/analytics.ts</code>.
      </p>

      <div className="mt-8 space-y-6">
        {currentStep.id === "medication" && (
          <fieldset className="space-y-3">
            <legend className="sr-only">Select medication</legend>
            {MEDICATION_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                  medication === opt.value
                    ? "border-accent bg-accent/10"
                    : "border-foreground/15 hover:border-foreground/25"
                }`}
              >
                <input
                  type="radio"
                  className="accent-accent"
                  name="medication"
                  value={opt.value}
                  checked={medication === opt.value}
                  onChange={() => setMedication(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </fieldset>
        )}

        {currentStep.id === "supplement" && (
          <div>
            <label htmlFor="supplement" className="text-sm font-medium text-foreground">
              Supplement name
            </label>
            <input
              id="supplement"
              type="text"
              autoComplete="off"
              placeholder="e.g. magnesium glycinate"
              value={supplementQuery}
              onChange={(e) => setSupplementQuery(e.target.value)}
              className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm outline-none ring-accent/30 placeholder:text-foreground/35 focus:ring-2"
            />
          </div>
        )}

        {currentStep.id === "summary" && (
          <dl className="space-y-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-foreground/55">Medication</dt>
              <dd className="font-medium text-foreground">
                {MEDICATION_OPTIONS.find((m) => m.value === medication)?.label ?? "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-foreground/55">Supplement</dt>
              <dd className="font-medium text-foreground">{supplementQuery.trim() || "—"}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0}
          className="rounded-full px-4 py-2 text-sm font-medium text-foreground/70 transition hover:text-foreground disabled:opacity-30"
        >
          Back
        </button>
        {currentStep.id !== "summary" ? (
          <button
            type="button"
            onClick={goNext}
            disabled={!canAdvance}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            onClick={finish}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-sm transition hover:opacity-95"
          >
            Finish (demo)
          </button>
        )}
      </div>
    </div>
  );
}
