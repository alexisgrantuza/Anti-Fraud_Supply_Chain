import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Role } from "./types";
import { ROLE_OPTIONS } from "./constants";

export function RoleSelectionStep({
  roleChoice,
  setRoleChoice,
}: {
  roleChoice: Role | undefined;
  setRoleChoice: (role: Role) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium mb-2 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
          Welcome aboard!
        </h2>
        <p className="text-zinc-300 font-medium">
          Let's get started by choosing your role
        </p>
      </div>

      <RadioGroup
        value={roleChoice}
        onValueChange={(value) => setRoleChoice(value as Role)}
      >
        <div className="space-y-3 pt-4">
          {ROLE_OPTIONS.map((role) => {
            const Icon = role.icon;
            const isSelected = roleChoice === role.value;
            return (
              <label
                key={role.value}
                className={`flex w-full p-6 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-zinc-900 bg-orange-950/30 shadow-lg shadow-orange-600/20"
                    : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-800 hover:bg-zinc-900/80"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center bg-transparent `}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-white">
                        {role.label}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {role.description}
                      </p>
                    </div>
                  </div>
                  <RadioGroupItem
                    value={role.value}
                    className="border-zinc-600 bg-white border-none"
                  />
                </div>
              </label>
            );
          })}
        </div>
      </RadioGroup>
    </div>
  );
}
