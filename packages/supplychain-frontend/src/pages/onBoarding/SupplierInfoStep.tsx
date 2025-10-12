import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Award, FileText } from "lucide-react";

export function SupplierInfoStep({
  supplierName,
  setSupplierName,
  supplierLicenseNumber,
  setSupplierLicenseNumber,
}: {
  supplierName: string;
  setSupplierName: (value: string) => void;
  supplierLicenseNumber: string;
  setSupplierLicenseNumber: (value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
          Supplier credentials
        </h2>
        <p className="text-zinc-300">Provide your business verification details</p>
      </div>

      <div className="space-y-5 pt-4">
        <div>
          <Label htmlFor="supplierName" className="text-zinc-300">
            Supplier Company Name
          </Label>
          <div className="relative mt-2">
            <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              id="supplierName"
              type="text"
              value={supplierName}
              onChange={(e) => setSupplierName(e.target.value)}
              placeholder="Legal company name"
              className="pl-12 bg-zinc-900/60 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-orange-600 focus:ring-orange-600/20"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="licenseNumber" className="text-zinc-300">
            Business License Number
          </Label>
          <div className="relative mt-2">
            <Award className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              id="licenseNumber"
              type="text"
              value={supplierLicenseNumber}
              onChange={(e) => setSupplierLicenseNumber(e.target.value)}
              placeholder="DTI/SEC License Number"
              className="pl-12 bg-zinc-900/60 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-orange-600 focus:ring-orange-600/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
