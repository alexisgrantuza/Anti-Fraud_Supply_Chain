"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Package, QrCode, CheckCircle } from "lucide-react";
import InView from "@/components/common/InView";
import { AnimatedBeam } from "@/components/ui/animated-beam"; // adjust path if needed

const steps = [
  {
    id: "s1",
    icon: Package,
    step: "01",
    title: "Register Product",
    description:
      "Manufacturers register products on the blockchain with unique identifiers and provenance data.",
  },
  {
    id: "s2",
    icon: QrCode,
    step: "02",
    title: "Scan & Track",
    description:
      "Distributors and retailers scan QR codes to update location and verify authenticity in real-time.",
  },
  {
    id: "s3",
    icon: CheckCircle,
    step: "03",
    title: "Verify Authenticity",
    description:
      "Consumers scan products to instantly verify authenticity and view complete supply chain history.",
  },
];

// Palette
const PALETTE = {
  red: "#FF4F00", // primary red/orange
  orange: "#FF9000",
  gold: "#FFC857",
  dark: "#0B0B0B",
  gray: "#111216",
  white: "#FFFFFF",
};

function NodeCircle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`z-10 flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full border-2 p-2 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.8)] ${className}`}
    >
      {children}
    </div>
  );
}

export default function HowItWorksBeam() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const step1Ref = useRef<HTMLDivElement | null>(null);
  const step2Ref = useRef<HTMLDivElement | null>(null);
  const step3Ref = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const hubLeftRef = useRef<HTMLDivElement | null>(null);
  const hubRightRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="relative py-12 md:py-20 bg-black/95 overflow-hidden">
      {/* Animated background blobs */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          animate={{ x: [-80, 0, 80, 0, -80], y: [-20, 20, -10, 30, -20] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute left-10 top-24 w-72 h-72 rounded-full bg-[rgba(255,79,0,0.06)] blur-3xl"
        />
        <motion.div
          animate={{ x: [100, 0, -100, 0, 100], y: [40, -30, 10, -40, 40] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute right-10 bottom-24 w-56 h-56 rounded-full bg-[rgba(255,200,87,0.04)] blur-3xl"
        />
      </motion.div>

      <div className="relative container mx-auto px-4" ref={containerRef}>
        <InView
          from={{ opacity: 0, y: 20 }}
          to={{ opacity: 1, y: 0 }}
          duration={0.7}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-6xl font-light text-white mb-2">
            How it 
            <span className="font-light text-orange-500"> works</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Simple, secure, and transparent supply chain tracking in three easy
            steps. Scan, verify, and trust—every step recorded on-chain.
          </p>
        </InView>

        {/* Beam stage */}
        <div className="relative mt-10 flex flex-col items-center gap-10 md:gap-16">
          {/* nodes layout: left, center(hub), right on desktop; stacked on mobile */}
          <div className="flex w-full max-w-4xl items-center justify-between gap-6">
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-4 md:w-1/3">
              <div ref={step1Ref} className="relative">
                <NodeCircle className="bg-[rgba(255,79,0,0.06)] border-[rgba(255,79,0,0.25)]">
                  <Package className="w-6 h-6 text-[rgb(255,79,0)]" />
                </NodeCircle>
              </div>
              <motion.div
                initial={{ y: 8, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="text-center"
              >
                <div className="text-xs text-gray-300">01</div>
                <h4 className="text-lg font-semibold text-white mt-1">
                  Register Product
                </h4>
                <p className="text-sm text-gray-400 mt-2">
                  Manufacturers register products on the blockchain with unique
                  identifiers and provenance data.
                </p>
              </motion.div>
            </div>

            {/* Hub */}
            <div className="flex flex-col items-center gap-3 md:w-1/3">
              <div
                ref={hubRef}
                className="relative rounded-xl p-4 flex items-center justify-center"
              >
                {/* Edge anchor points for beams to stop at the hub border */}
                <div
                  ref={hubLeftRef}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-0 h-0"
                />
                <div
                  ref={hubRightRef}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-0 h-0"
                />
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: [0.98, 1, 0.98] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  <div className="relative z-20 flex items-center justify-center rounded-2xl p-3 bg-gradient-to-br from-[rgba(255,79,0,0.06)] to-[rgba(255,200,87,0.04)] border border-gray-800 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center gap-2">
                      <div className="h-14 w-14 flex items-center justify-center rounded-full bg-white">
                        <CheckCircle className="w-7 h-7 text-[rgb(255,144,0)]" />
                      </div>
                      <div className="hidden md:block text-left">
                        <div className="text-sm text-gray-300">Hub</div>
                        <div className="text-base font-semibold text-white">
                          Verification Engine
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              <div className="text-center md:hidden">
                {/* mobile hub label */}
                <div className="text-sm text-gray-300">Verification Engine</div>
              </div>
            </div>

            {/* Step 2 & 3 combined on right side (stacked vertically on small screens) */}
            <div className="flex flex-col items-center gap-6 md:w-1/3">
              {/* Step 2 */}
              <div className="flex flex-col items-center gap-4 w-full">
                <div ref={step2Ref}>
                  <NodeCircle className="bg-[rgba(255,144,0,0.06)] border-[rgba(255,144,0,0.18)]">
                    <QrCode className="w-6 h-6 text-[rgb(255,144,0)]" />
                  </NodeCircle>
                </div>
                <motion.div
                  initial={{ y: 8, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="text-center"
                >
                  <div className="text-xs text-gray-300">02</div>
                  <h4 className="text-lg font-semibold text-white mt-1">
                    Scan & Track
                  </h4>
                  <p className="text-sm text-gray-400 mt-2">
                    Distributors and retailers scan QR codes to update location
                    and verify authenticity in real-time.
                  </p>
                </motion.div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center gap-4 w-full">
                <div ref={step3Ref}>
                  <NodeCircle className="bg-[rgba(255,200,87,0.06)] border-[rgba(255,200,87,0.14)]">
                    <CheckCircle className="w-6 h-6 text-[rgb(255,200,87)]" />
                  </NodeCircle>
                </div>
                <motion.div
                  initial={{ y: 8, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-center"
                >
                  <div className="text-xs text-gray-300">03</div>
                  <h4 className="text-lg font-semibold text-white mt-1">
                    Verify Authenticity
                  </h4>
                  <p className="text-sm text-gray-400 mt-2">
                    Consumers scan products to instantly verify authenticity and
                    view complete supply chain history.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* small cards beneath nodes for extra context (moving cards effect) */}
          <div className="mt-6 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4 px-2">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const cardBg =
                i === 0
                  ? "bg-[rgba(255,79,0,0.04)]"
                  : i === 1
                  ? "bg-[rgba(255,144,0,0.03)]"
                  : "bg-[rgba(255,200,87,0.03)]";

              return (
                <motion.div
                  key={s.id}
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.06 * i }}
                >
                  <Card
                    className={`p-4 border-gray-800 ${cardBg} backdrop-blur-sm hover:shadow-2xl transition-shadow duration-300`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="rounded-md p-2"
                        style={{ background: "rgba(255,255,255,0.02)" }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{
                            color:
                              i === 0
                                ? PALETTE.red
                                : i === 1
                                ? PALETTE.orange
                                : PALETTE.gold,
                          }}
                        />
                      </div>
                      <div>
                        <div className="text-xs text-gray-300">
                          Step {s.step}
                        </div>
                        <div className="text-sm font-semibold text-white">
                          {s.title}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {s.description}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Animated beams connecting each step node to the hub */}
        {/* beam colors use palette: orange -> red/gold */}
        <div className="pointer-events-none absolute inset-0 top-0 left-0">
          {/* from step1 -> hub */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={step1Ref}
            toRef={hubLeftRef}
            curvature={-40}
            endYOffset={-6}
            gradientStartColor={PALETTE.orange}
            gradientStopColor={PALETTE.red}
            pathOpacity={0.15}
            pathWidth={3}
            duration={4.5}
          />
          {/* from step2 -> hub */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={step2Ref}
            toRef={hubRightRef}
            curvature={0}
            endYOffset={0}
            gradientStartColor={PALETTE.orange}
            gradientStopColor={PALETTE.gold}
            pathOpacity={0.16}
            pathWidth={3}
            duration={3.8}
            delay={0.2}
          />
          {/* from step3 -> hub */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={step3Ref}
            toRef={hubRightRef}
            curvature={40}
            endYOffset={6}
            gradientStartColor={PALETTE.gold}
            gradientStopColor={PALETTE.red}
            pathOpacity={0.14}
            pathWidth={3}
            duration={4.2}
            delay={0.1}
            reverse
          />
        </div>
      </div>
    </section>
  );
}
