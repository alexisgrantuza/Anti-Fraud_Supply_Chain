import { Card } from "@/components/ui/card";
import { Package, QrCode, CheckCircle } from "lucide-react";
import InView from "@/components/common/InView";

const steps = [
  {
    icon: Package,
    step: "01",
    title: "Register Product",
    description: "Manufacturers register products on the blockchain with unique identifiers and provenance data.",
  },
  {
    icon: QrCode,
    step: "02",
    title: "Scan & Track",
    description: "Distributors and retailers scan QR codes to update location and verify authenticity in real-time.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Verify Authenticity",
    description: "Consumers scan products to instantly verify authenticity and view complete supply chain history.",
  },
];


export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-indigo-950">
      <div className="container mx-auto px-4">
        <InView from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} duration={0.8} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Simple, secure, and transparent supply chain tracking in three easy steps.
          </p>
        </InView>

        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <InView key={index} from={{ opacity: 0, x: -50 }} to={{ opacity: 1, x: 0 }} duration={0.8} delay={0.2 * index}>
                <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700 p-8 relative group hover:border-cyan-500/50 transition-colors duration-300">
                  <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-cyan-500/30 transition-colors duration-300">
                        <Icon className="h-8 w-8 text-cyan-400" />
                      </div>
                      <span className="text-4xl font-bold text-cyan-400 font-mono">
                        {step.step}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-white mb-4">
                      {step.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connection line for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent opacity-50" />
                  )}
                </Card>
              </InView>
            );
          })}
        </div>

        {/* Mobile connection arrows */}
        <div className="md:hidden flex justify-center mt-8 space-x-4">
          <div className="w-8 h-0.5 bg-cyan-500 rounded-full" />
          <div className="w-8 h-0.5 bg-cyan-500 rounded-full" />
        </div>
      </div>
    </section>
  );
}
