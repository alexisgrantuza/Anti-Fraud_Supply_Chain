import { Card } from "@/components/ui/card";
import { Shield, Lock, Globe, Zap } from "lucide-react";
import InView from "@/components/common/InView";

const features = [
  {
    icon: Shield,
    title: "Fraud Prevention",
    description: "Immutable blockchain records prevent counterfeiting and supply chain tampering.",
  },
  {
    icon: Lock,
    title: "Secure Tracking",
    description: "End-to-end encryption ensures your data remains private and verifiable.",
  },
  {
    icon: Globe,
    title: "Global Transparency",
    description: "Real-time visibility across international supply chains for all stakeholders.",
  },
  {
    icon: Zap,
    title: "Instant Verification",
    description: "QR code scanning provides immediate authenticity validation on any device.",
  },
];

export default function Features() {
  return (
    <section className="py-16 md:py-24 bg-gray-950">
      <div className="container mx-auto px-4">
        <InView from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} duration={0.8} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built for the modern supply chain, our Web3 solution provides
            unprecedented security and transparency.
          </p>
        </InView>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <InView key={index} from={{ opacity: 0, y: 50 }} to={{ opacity: 1, y: 0 }} duration={0.6} delay={0.1 * index}>
                <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800 hover:border-gray-700 transition-colors duration-300 p-6 h-full group">
                  <div className="flex flex-col items-center text-center h-full">
                    <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-cyan-500/30 transition-colors duration-300">
                      <Icon className="h-8 w-8 text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
