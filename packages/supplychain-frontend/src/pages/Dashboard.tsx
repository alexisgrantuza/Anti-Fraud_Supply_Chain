import React, { useState } from "react";
import { User, Building, Award } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuthStore } from "../store/authStore";
import { BackgroundEffects } from "./dashboard/BackgroundEffects";
import { ProgressBar } from "./dashboard/ProgressBar";
import type { Role, OnboardingStep } from "./dashboard/types";
import { RoleSelectionStep } from "./dashboard/RoleSelectionStep";
import { PersonalInfoStep } from "./dashboard/PersonalInfoStep";
import { OrganizationStep } from "./dashboard/OrganizationStep";
import { SupplierInfoStep } from "./dashboard/SupplierInfoStep";
import { NavigationFooter } from "./dashboard/NavigationFooter";

// Types and constants moved to ./dashboard/*

// Main Dashboard Component
function Dashboard() {
  const { user, needsOnboarding, completeOnboarding, isLoading } =
    useAuthStore();

  // State
  const [currentStep, setCurrentStep] = useState(0);
  const [roleChoice, setRoleChoice] = useState<Role | undefined>(undefined);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [supplierName, setSupplierName] = useState("");
  const [supplierLicenseNumber, setSupplierLicenseNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Computed
  const steps: OnboardingStep[] = [
    { id: "role", title: "Choose your role", icon: User },
    { id: "personal", title: "Personal information", icon: User },
    { id: "organization", title: "Organization details", icon: Building },
    ...(roleChoice === "SUPPLIER"
      ? [{ id: "supplier", title: "Supplier information", icon: Award }]
      : []),
  ];

  // Validation
  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return roleChoice !== undefined;
      case 1:
        return name.trim() !== "" && email.trim() !== "";
      case 2:
        return organization.trim() !== "";
      case 3:
        return (
          roleChoice !== "SUPPLIER" ||
          (supplierName.trim() !== "" && supplierLicenseNumber.trim() !== "")
        );
      default:
        return false;
    }
  };

  // Handlers
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await completeOnboarding({
        roleChoice,
        name: name || undefined,
        email: email || undefined,
        organization: organization || undefined,
        supplierName: roleChoice === "SUPPLIER" ? supplierName : undefined,
        supplierLicenseNumber:
          roleChoice === "SUPPLIER" ? supplierLicenseNumber : undefined,
      });
    } catch (err: any) {
      setError(err?.message || "Failed to complete onboarding");
    } finally {
      setSubmitting(false);
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Onboarding Flow
  if (needsOnboarding) {
    return (
      <div className="relative min-h-screen bg-black text-white flex items-center justify-center p-4 overflow-hidden">
        <BackgroundEffects />

        <div className="relative w-full max-w-2xl">
          <ProgressBar steps={steps} currentStep={currentStep} />

          <Card className="bg-zinc-900/80 backdrop-blur-xl border-zinc-800">
            <CardContent className="p-8">
              {error && (
                <Alert
                  variant="destructive"
                  className="mb-6 bg-orange-950/50 border-orange-900"
                >
                  <div className="w-2 h-2 bg-orange-600 rounded-full" />
                  <AlertDescription className="text-orange-200 ml-2">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {currentStep === 0 && (
                <RoleSelectionStep
                  roleChoice={roleChoice}
                  setRoleChoice={setRoleChoice}
                />
              )}
              {currentStep === 1 && (
                <PersonalInfoStep
                  name={name}
                  setName={setName}
                  email={email}
                  setEmail={setEmail}
                />
              )}
              {currentStep === 2 && (
                <OrganizationStep
                  organization={organization}
                  setOrganization={setOrganization}
                />
              )}
              {currentStep === 3 && roleChoice === "SUPPLIER" && (
                <SupplierInfoStep
                  supplierName={supplierName}
                  setSupplierName={setSupplierName}
                  supplierLicenseNumber={supplierLicenseNumber}
                  setSupplierLicenseNumber={setSupplierLicenseNumber}
                />
              )}

              <NavigationFooter
                currentStep={currentStep}
                totalSteps={steps.length}
                canProceed={canProceed()}
                submitting={submitting}
                onBack={handleBack}
                onNext={handleNext}
                onSubmit={handleSubmit}
              />
            </CardContent>
          </Card>

          <div className="text-center mt-6 text-sm text-zinc-500">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <section className="relative h-[280px] w-full">
        <div className="relative h-full w-full bg-gradient-to-b from-black/20 via-black/40 to-black flex items-end">
          <div className="container mx-auto px-6 pb-6">
            <h1 className="text-4xl font-light">
              <span className="text-white">Your </span>
              <span className="text-orange-400">Dashboard</span>
            </h1>
            <p className="text-zinc-300 mt-2">
              Welcome back,{" "}
              <span className="text-orange-400 font-mono">
                {user?.walletAddress}
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="relative container mx-auto px-6 py-8">
        <Card className="bg-zinc-900/80 backdrop-blur-xl border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">Overview</CardTitle>
            <CardDescription className="text-zinc-400">
              This is where your key supply chain metrics will appear.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
