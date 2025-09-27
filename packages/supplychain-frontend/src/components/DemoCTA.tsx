import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QrCode, Smartphone, ArrowRight } from "lucide-react";
import InView from "@/components/common/InView";

export default function DemoCTA() {
  return (
    <section className="py-16 md:py-24 bg-gray-950">
      <div className="container mx-auto px-4">
        <InView from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} duration={0.8} className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-cyan-900/50 to-purple-900/50 backdrop-blur-md border-cyan-500/30 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <InView from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} duration={0.6} className="text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-500/20 rounded-full mb-6">
                  <QrCode className="h-8 w-8 text-cyan-400" />
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Try the Scanner Demo
                </h2>

                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Experience how easy it is to verify product authenticity with our
                  blockchain-powered QR scanner. See the complete supply chain
                  history in seconds.
                </p>

                <Button
                  size="lg"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 text-lg font-semibold group"
                >
                  Launch Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </InView>

              <InView from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} duration={0.6} delay={0.1} className="flex justify-center md:justify-end">
                <div className="relative">
                  <motion.div
                    className="w-64 h-80 bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-700 p-6 relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

                    <div className="relative z-10 h-full flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-white text-lg font-semibold">Scanner</h3>
                        <Smartphone className="h-6 w-6 text-cyan-400" />
                      </div>

                      <div className="flex-1 bg-gray-800/50 rounded-lg p-4 mb-4 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 border-2 border-cyan-400 rounded-lg flex items-center justify-center">
                            <QrCode className="h-16 w-16 text-cyan-400" />
                          </div>
                        </div>

                        <div className="absolute bottom-2 left-2 right-2">
                          <div className="bg-gray-700/70 rounded p-2">
                            <div className="flex items-center text-cyan-400 text-xs">
                              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                              Scanning...
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between text-gray-400">
                          <span>Authenticity:</span>
                          <span className="text-green-400">Verified ✓</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>Origin:</span>
                          <span className="text-green-400">Trusted</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating particles */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-2 h-2 bg-cyan-400 rounded-full"
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                  <motion.div
                    className="absolute -bottom-4 -left-4 w-1 h-1 bg-purple-400 rounded-full"
                    animate={{
                      y: [0, 20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: 0.5,
                    }}
                  />
                </div>
              </InView>
            </div>
          </Card>
        </InView>
      </div>
    </section>
  );
}
