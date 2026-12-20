"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { BUILDER_BASE_PRICE, builderSteps } from "@/lib/builder";
import { useCart } from "@/lib/cart-store";
import { unsplash } from "@/lib/images";
import type { BuilderOption } from "@/types/catalog";

type Selection = Record<string, string[]>;

const emptySelection: Selection = {
  base: [],
  protein: [],
  sauce: [],
  crunch: [],
  finish: [],
};

export function RollBuilder() {
  const { addItem } = useCart();
  const [stepIndex, setStepIndex] = useState(0);
  const [selection, setSelection] = useState<Selection>(emptySelection);
  const [added, setAdded] = useState(false);

  const step = builderSteps[stepIndex];

  const selectedOptions = useMemo(() => {
    return builderSteps.flatMap((builderStep) =>
      builderStep.options.filter((option) =>
        selection[builderStep.id]?.includes(option.id),
      ),
    );
  }, [selection]);

  const price =
    BUILDER_BASE_PRICE +
    selectedOptions.reduce((sum, option) => sum + option.price, 0);

  const canContinue = step.required
    ? (selection[step.id]?.length ?? 0) > 0
    : true;

  const isComplete = builderSteps
    .filter((builderStep) => builderStep.required)
    .every((builderStep) => (selection[builderStep.id]?.length ?? 0) > 0);

  function toggle(option: BuilderOption) {
    setSelection((current) => {
      const existing = current[step.id] ?? [];
      const already = existing.includes(option.id);

      if (step.maxSelect === 1) {
        return { ...current, [step.id]: already ? [] : [option.id] };
      }

      if (already) {
        return {
          ...current,
          [step.id]: existing.filter((id) => id !== option.id),
        };
      }

      if (existing.length >= step.maxSelect) return current;
      return { ...current, [step.id]: [...existing, option.id] };
    });
  }

  function addCustomRoll() {
    if (!isComplete) return;
    const protein = builderSteps[1].options.find((option) =>
      selection.protein.includes(option.id),
    );

    addItem({
      name: "Custom Republic Roll",
      image: unsplash("1626700051175-6818013e1d4f"),
      unitPrice: price,
      diet: protein?.diet,
      customizations: builderSteps.map((builderStep) => ({
        label: builderStep.title,
        value:
          builderStep.options
            .filter((option) => selection[builderStep.id]?.includes(option.id))
            .map((option) => option.name)
            .join(", ") || "None",
      })),
    });
    setAdded(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[32px] border border-white/8 bg-charcoal-2 p-5 md:p-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {builderSteps.map((builderStep, index) => (
            <button
              key={builderStep.id}
              type="button"
              onClick={() => setStepIndex(index)}
              className={`rounded-full px-4 py-2 text-sm whitespace-nowrap ${
                index === stepIndex ? "bg-orange text-white" : "bg-white/6"
              }`}
            >
              {index + 1}. {builderStep.title}
            </button>
          ))}
        </div>

        <h2 className="font-display mt-6 text-4xl">{step.title}</h2>
        <p className="mt-2 text-cream/65">{step.subtitle}</p>

        <div className="mt-6 grid gap-3">
          {step.options.map((option) => {
            const active = selection[step.id]?.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => toggle(option)}
                className={`flex items-center justify-between rounded-3xl border px-4 py-4 text-left transition ${
                  active
                    ? "border-orange bg-orange/10"
                    : "border-white/8 bg-charcoal hover:border-white/20"
                }`}
              >
                <span>
                  <span className="block font-semibold">{option.name}</span>
                  <span className="mt-1 block text-sm text-cream/55">
                    {option.description}
                  </span>
                </span>
                <span className="text-sm text-orange">
                  {option.price ? `+₹${option.price}` : "Included"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => setStepIndex((value) => Math.max(0, value - 1))}
            disabled={stepIndex === 0}
          >
            Back
          </Button>
          {stepIndex < builderSteps.length - 1 ? (
            <Button
              onClick={() => setStepIndex((value) => value + 1)}
              disabled={!canContinue}
            >
              Next step
            </Button>
          ) : (
            <Button onClick={addCustomRoll} disabled={!isComplete}>
              {added ? "Custom roll added" : "Add custom roll"}
            </Button>
          )}
        </div>
      </div>

      <aside className="h-fit rounded-[32px] border border-white/8 bg-cream p-6 text-ink lg:sticky lg:top-24">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
          Live ticket
        </p>
        <h3 className="font-display mt-2 text-3xl">Your roll</h3>
        <p className="mt-2 text-sm text-ink/60">Base wrap starts at ₹149.</p>
        <ul className="mt-6 space-y-3 text-sm">
          {builderSteps.map((builderStep) => {
            const names = builderStep.options
              .filter((option) => selection[builderStep.id]?.includes(option.id))
              .map((option) => option.name);
            return (
              <li key={builderStep.id} className="flex justify-between gap-4">
                <span className="text-ink/50">{builderStep.title}</span>
                <span className="text-right font-medium">
                  {names.join(", ") || "—"}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
          <span>Total</span>
          <Price amount={price} className="text-2xl" />
        </div>
      </aside>
    </div>
  );
}
