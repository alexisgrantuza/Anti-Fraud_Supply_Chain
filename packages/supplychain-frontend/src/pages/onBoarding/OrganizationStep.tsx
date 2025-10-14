import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Building } from "lucide-react";

export function OrganizationStep({
  organization,
  setOrganization,
}: {
  organization: string;
  setOrganization: (value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium mb-2 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
          Organization details
        </h2>
        <p className="text-zinc-300 font-medium">Where do you work or study?</p>
      </div>

      <div className="pt-4">
        <Label htmlFor="organization" className="text-zinc-300">
          Organization Name
        </Label>
        <div className="relative mt-2">
          <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <Input
            id="organization"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Acme Construction Inc."
            className="pl-12 bg-zinc-900/60 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-orange-600 focus:ring-orange-600/20"
          />
        </div>
      </div>
    </div>
  );
}
