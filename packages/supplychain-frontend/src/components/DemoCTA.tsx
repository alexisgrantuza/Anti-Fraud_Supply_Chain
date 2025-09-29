"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { QrCode, Play, Rocket, ArrowRight } from "lucide-react";

// Palette reference used across the app
const PALETTE = {
  red: "#FF4F00",
  orange: "#FF9000",
  gold: "#FFC857",
  white: "#FFFFFF",
  gray: "#111216",
  black: "#000000",
};

// Thin flying beam
function FlyingBeam({
  delay = 0,
  duration = 10,
  className = "",
  from = { x: -200, y: 0 },
  to = { x: 200, y: 0 },
  colors = [PALETTE.red, PALETTE.orange, PALETTE.gold],
}: {
  delay?: number;
  duration?: number;
  className?: string;
  from?: { x: number; y: number };
  to?: { x: number; y: number };
  colors?: string[];
}) {
  const gradient = `linear-gradient(90deg, ${colors[0]}00, ${colors[0]}66, ${colors[1]}B3, ${colors[2]}66, ${colors[2]}00)`;
  return (
    <motion.div
      aria-hidden
      initial={{ x: from.x, y: from.y, opacity: 0.0 }}
      animate={{ x: to.x, y: to.y, opacity: [0, 1, 1, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
      className={`pointer-events-none absolute h-[3px] w-80 opacity-80 blur-[0.5px] mix-blend-screen ${className}`}
      style={{ background: gradient, boxShadow: "0 0 12px rgba(255,144,0,0.45)" }}
    />
  );
}

// Circulating ring with subtle beams
function OrbitRing() {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,144,0,0.08),transparent_70%)] blur-2xl" />

      {/* Rotating dashed orbit */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-full border border-transparent"
        style={{
          maskImage:
            "conic-gradient(from 0deg, transparent 0deg, black 40deg, transparent 80deg)",
          WebkitMaskImage:
            "conic-gradient(from 0deg, transparent 0deg, black 40deg, transparent 80deg)",
          background:
            "conic-gradient(from 0deg, rgba(255,79,0,0.2), rgba(255,200,87,0.18), rgba(255,144,0,0.18), rgba(255,79,0,0.2))",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      />

      {/* Thin inner orbit */}
      <motion.div
        aria-hidden
        className="absolute inset-8 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, rgba(255,200,87,0.18), rgba(255,79,0,0.2), rgba(255,144,0,0.18), rgba(255,200,87,0.18))",
          maskImage:
            "radial-gradient(circle, black 60%, transparent 61%)",
          WebkitMaskImage:
            "radial-gradient(circle, black 60%, transparent 61%)",
        }}
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
      />

      {/* Orbiting dots */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 16 + i * 4, ease: "linear" }}
          style={{ width: "100%", height: "100%" }}
        >
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full"
            style={{ background: i === 1 ? PALETTE.gold : PALETTE.orange, boxShadow: "0 0 12px rgba(255,144,0,0.8)" }}
          />
        </motion.div>
      ))}

      {/* Center node */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative rounded-2xl p-4 md:p-5 bg-gradient-to-br from-[rgba(255,79,0,0.07)] to-[rgba(255,200,87,0.05)] border border-neutral-800/60 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-white grid place-items-center">
              <Rocket className="h-6 w-6 text-[rgb(255,79,0)]" />
            </div>
            <div>
              <div className="text-xs text-gray-300">Live Demo</div>
              <div className="text-base md:text-lg font-semibold text-white">
                Anti‑Fraud Engine
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoCTA() {
  return (
    <section className="relative overflow-hidden bg-black/95 max-w-7xl mx-auto">
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient blobs */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-24 top-10 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "rgba(255,79,0,0.06)" }}
          animate={{ x: [-30, 10, -20], y: [0, 20, -10] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 bottom-10 w-[28rem] h-[28rem] rounded-full blur-3xl"
          style={{ background: "rgba(255,200,87,0.05)" }}
          animate={{ x: [20, -10, 30], y: [10, -20, 10] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Flying beams background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <FlyingBeam className="top-24 left-0 rotate-6" from={{ x: -400, y: 0 }} to={{ x: 1400, y: 0 }} duration={14} delay={0} />
        <FlyingBeam className="top-1/2 left-0 -rotate-3" from={{ x: -500, y: 0 }} to={{ x: 1300, y: 0 }} duration={12} delay={3} colors={[PALETTE.orange, PALETTE.gold, PALETTE.red]} />
        <FlyingBeam className="bottom-32 left-0 rotate-[12deg]" from={{ x: -600, y: 0 }} to={{ x: 1200, y: 0 }} duration={16} delay={1.5} />
        <FlyingBeam className="top-1/3 left-0 rotate-[18deg]" from={{ x: -700, y: 0 }} to={{ x: 1300, y: 0 }} duration={20} delay={2.2} colors={[PALETTE.gold, PALETTE.orange, PALETTE.red]} />
        <FlyingBeam className="top-10 left-0 rotate-[2deg]" from={{ x: -450, y: 0 }} to={{ x: 1450, y: 0 }} duration={18} delay={1} colors={[PALETTE.red, PALETTE.orange, PALETTE.gold]} />
        <FlyingBeam className="bottom-20 left-0 -rotate-[8deg]" from={{ x: -520, y: 0 }} to={{ x: 1350, y: 0 }} duration={15} delay={2.6} colors={[PALETTE.gold, PALETTE.orange, PALETTE.red]} />
        <FlyingBeam className="top-[70%] left-0 rotate-[9deg]" from={{ x: -650, y: 0 }} to={{ x: 1250, y: 0 }} duration={19} delay={0.8} colors={[PALETTE.orange, PALETTE.red, PALETTE.gold]} />
        <FlyingBeam className="top-40 left-0 -rotate-[15deg]" from={{ x: -480, y: 0 }} to={{ x: 1380, y: 0 }} duration={21} delay={3.1} colors={[PALETTE.gold, PALETTE.red, PALETTE.orange]} />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-900/20 border border-orange-700/30 backdrop-blur-sm"
            >
              <QrCode className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium">Interactive Demo</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl font-light text-white leading-[1.1] tracking-tight"
            >
              Experience Space‑grade
              <br />
              <span className="font-normal text-orange-400">Material Integrity</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg text-gray-200 leading-relaxed max-w-xl font-light"
            >
              Simulate a public‑works inspection workflow. Watch verified batches flow through our
              blockchain rail with real‑time QR checks, test results, and fraud locks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-400 px-6 py-3 font-medium transition-all">
                <Play className="mr-2 h-4 w-4" />
                Launch Live Demo
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-gray-300 hover:text-white hover:bg-neutral-900/50 px-6 py-3 font-medium border border-neutral-800/50 transition-all"
              >
                Explore Features
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Orbit visualization */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <OrbitRing />
              {/* Foreground accent sweep */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-6 rounded-[2rem]"
                style={{
                  background:
                    "radial-gradient(600px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%), rgba(255,144,0,0.08), transparent 70%)",
                }}
                animate={{ opacity: [0.08, 0.16, 0.08] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

