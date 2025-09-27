import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  QrCode,
  ArrowRight,
  Shield,
  Eye,
  Truck,
  AlertTriangle,
} from "lucide-react";
import { CometCardDemo } from "./CometCard";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-visible bg-transparent">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Minimal floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[85vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 -mt-28"
          >
            {/* Anti-fraud badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-900/20 border border-orange-700/30 backdrop-blur-sm"
            >
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium">
                Anti-Fraud Technology
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl lg:text-7xl font-light text-white leading-[1.1] tracking-tight"
            >
              Secure Public
              <br />
              <span className="font-normal text-orange-400">
                Infrastructure
              </span>
            </motion.h1>

            {/* Description focused on public works */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-gray-200 leading-relaxed max-w-lg font-light"
            >
              End material fraud in public construction projects. Every concrete
              batch, steel shipment, and building material gets verifiable
              blockchain provenance with QR code verification for complete
              transparency.
            </motion.p>

            {/* Problem-focused stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-8 py-6"
            >
              <div>
                <div className="text-2xl font-light text-white mb-1">30%</div>
                <div className="text-sm text-gray-300 font-light">
                  Material Fraud
                </div>
              </div>
              <div>
                <div className="text-2xl font-light text-white mb-1">$2.3B</div>
                <div className="text-sm text-gray-300 font-light">
                  Annual Loss
                </div>
              </div>
              <div>
                <div className="text-2xl font-light text-white mb-1">100%</div>
                <div className="text-sm text-gray-300 font-light">
                  Verifiable
                </div>
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex gap-4"
            >
              <Button
                size="lg"
                className="bg-orange-500 text-white hover:bg-orange-400 px-6 py-3 font-medium transition-all duration-200"
              >
                <QrCode className="mr-2 h-4 w-4" />
                Start Pilot Program
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-gray-300 hover:text-white hover:bg-neutral-900/50 px-6 py-3 font-medium border border-neutral-800/50 transition-all duration-200"
              >
                View Case Study
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            {/* Key benefits for public works */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 pt-4 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-gray-300" />
                <span>Fraud Prevention</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-300" />
                <span>Public Transparency</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gray-300" />
                <span>Material Traceability</span>
              </div>
              <div className="flex items-center gap-2">
                <QrCode className="w-4 h-4 text-gray-300" />
                <span>QR Verification</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center lg:justify-end mt-7"
          >
            <CometCardDemo />
          </motion.div>
        </div>

        {/* Bottom section - Stakeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 pt-12 border-t border-neutral-900/50"
        >
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-6">
              Serving key stakeholders in public infrastructure
            </p>
            <div className="flex justify-center items-center gap-8 opacity-60 text-xs">
              <div className="text-gray-300 font-light">
                PROCUREMENT OFFICES
              </div>
              <div className="w-1 h-1 bg-gray-200 rounded-full" />
              <div className="text-gray-300 font-light">CONTRACTORS</div>
              <div className="w-1 h-1 bg-gray-200 rounded-full" />
              <div className="text-gray-300 font-light">MATERIAL SUPPLIERS</div>
              <div className="w-1 h-1 bg-gray-200 rounded-full" />
              <div className="text-gray-300 font-light">TESTING LABS</div>
              <div className="w-1 h-1 bg-gray-200 rounded-full" />
              <div className="text-gray-300 font-light">CIVIC WATCHDOGS</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
