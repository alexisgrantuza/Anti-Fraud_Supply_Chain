import type { ComponentType } from "react";

export type Role = "SUPPLIER" | "INSPECTOR" | "PUBLIC";

export interface OnboardingStep {
  id: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
}

export interface RoleOption {
  value: Role;
  icon: ComponentType<{ className?: string }>;
  label: string;
  description: string;
}
