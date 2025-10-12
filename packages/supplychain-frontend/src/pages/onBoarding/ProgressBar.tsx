import React from "react";
import type { OnboardingStep } from "./types";
import { CheckCircle } from "lucide-react";

export function ProgressBar({
  steps,
  currentStep,
}: {
  steps: OnboardingStep[];
  currentStep: number;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCompleted
                      ? "bg-orange-600"
                      : isCurrent
                      ? "bg-orange-600 ring-4 ring-orange-600/30"
                      : "bg-zinc-800 border-2 border-zinc-700"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-xs mt-2 text-zinc-400 hidden sm:block">
                  {step.title.split(" ")[0]}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                    isCompleted ? "bg-orange-600" : "bg-zinc-800"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
