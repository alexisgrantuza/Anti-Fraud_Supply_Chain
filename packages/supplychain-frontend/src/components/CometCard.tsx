import { CometCard } from "@/components/ui/comet-card";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";
import {
  MapPin,
  Package,
  Truck,
  CheckCircle,
  Clock,
  Shield,
  AlertTriangle,
  FileCheck,
  Building,
  TestTube,
} from "lucide-react";

export function CometCardDemo() {
  return (
    <CometCard>
      <div
        className="flex w-96 cursor-pointer flex-col rounded-2xl border border-neutral-800/50 bg-black/40 backdrop-blur-xl p-6 transition-all duration-300 hover:border-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/10"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white font-bold text-xl">
              Material Batch Tracker
            </h3>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <CheckCircle className="w-3 h-3 text-green-400" />
              <span className="text-green-400 text-xs font-medium">
                VERIFIED
              </span>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            Anti-fraud public works tracking
          </p>
        </div>

        {/* Interactive Visual */}
        <div className="relative mb-6 aspect-[4/3] w-full">
          <PixelatedCanvas
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop"
            width={320}
            height={240}
            cellSize={4}
            dotScale={0.95}
            shape="square"
            backgroundColor="#0a0a0a"
            dropoutStrength={0.2}
            interactive
            distortionStrength={4}
            distortionRadius={100}
            distortionMode="swirl"
            followSpeed={0.25}
            jitterStrength={3}
            jitterSpeed={3}
            sampleAverage
            tintColor="#f97316"
            tintStrength={0.15}
            className="absolute inset-0 h-full w-full rounded-xl border border-neutral-800/50 shadow-lg"
          />
        </div>

        {/* Material Information */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-900/50 border border-neutral-800/30">
            <div className="flex items-center gap-3">
              <Building className="w-5 h-5 text-orange-400" />
              <div>
                <div className="text-white font-medium text-sm">
                  Grade 60 Steel Rebar
                </div>
                <div className="text-gray-400 text-xs">Batch #ST-2024-089</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white font-medium text-sm">25 tons</div>
              <div className="text-gray-400 text-xs">Quantity</div>
            </div>
          </div>

          {/* Project Context */}
          <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-800/30">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">
                Highway Bridge Construction
              </span>
            </div>
            <div className="text-gray-400 text-xs">
              Project: Interstate 95 Bridge Expansion
            </div>
            <div className="text-gray-400 text-xs">
              Contractor: InfraTech Solutions LLC
            </div>
          </div>

          {/* Chain of Custody - Public Works Flow */}
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">Supplier Registered</span>
              <span className="ml-auto text-gray-500 text-xs">
                SteelCorp USA
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">Mill Test Certificate</span>
              <span className="ml-auto text-green-400 text-xs">Verified</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">Quality Lab Testing</span>
              <span className="ml-auto text-green-400 text-xs">Passed</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Truck className="w-4 h-4 text-orange-400 animate-pulse" />
              <span className="text-gray-300">Transport to Site</span>
              <span className="ml-auto text-orange-400 text-xs">
                In Transit
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-gray-600" />
              <span className="text-gray-500">Site Inspection</span>
              <span className="ml-auto text-gray-600 text-xs">Scheduled</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <FileCheck className="w-4 h-4 text-gray-600" />
              <span className="text-gray-500">Final Acceptance</span>
              <span className="ml-auto text-gray-600 text-xs">Pending</span>
            </div>
          </div>
        </div>

        {/* Testing Lab Info */}
        <div className="p-3 mb-4 rounded-lg bg-purple-900/20 border border-purple-800/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TestTube className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300 text-sm font-medium">
                Third-Party Testing
              </span>
            </div>
            <span className="text-green-400 text-xs">✓ PASSED</span>
          </div>
          <div className="text-gray-400 text-xs">
            Lab: MetalTest Analytics Inc.
          </div>
          <div className="text-gray-400 text-xs">
            Cert #: MT-2024-5847 | Tensile: 65.2 ksi
          </div>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-800/50">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">
              Public Verified
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div>ETA: 6 hours</div>
            <div>•</div>
            <div>Progress: 65%</div>
          </div>
        </div>

        {/* Hash indicator with QR reference */}
        <div className="mt-3 p-2 rounded-md bg-neutral-900/30 border border-neutral-800/30">
          <div className="flex items-center justify-between mb-1">
            <div className="text-gray-500 text-xs">Blockchain Hash:</div>
            <div className="text-orange-400 text-xs font-medium">
              Scan QR: ST-2024-089
            </div>
          </div>
          <div className="font-mono text-xs text-gray-400 break-all">
            0x9a3f7c2e8...b1d4f6a9c5e
          </div>
        </div>
      </div>
    </CometCard>
  );
}
