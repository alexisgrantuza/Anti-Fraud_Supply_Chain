"use client";
import { Shield, FileCheck, QrCode, Building, TestTube } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section className="py-20 md:py-20 bg-black relative overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-900/20 border border-orange-700/30 backdrop-blur-sm mb-6">
            <Shield className="w-4 h-4 text-orange-400" />
            <span className="text-orange-300 text-sm font-medium">
              System Capabilities
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Complete Material
            <br />
            <span className="font-normal text-orange-400">Accountability</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light">
            From supplier registration to final acceptance, every step is
            secured, verified, and transparent.
          </p>
        </motion.div>

        {/* Grid */}
        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
          <GridItem
            area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
            icon={<Building className="h-5 w-5 text-gray-400" />}
            title="Supplier Registration"
            description={
              <>
                Every material supplier is verified and registered with unique
                IDs.
                <b className="text-orange-400"> Batch numbers</b> and production
                dates create an immutable chain of custody from the start.
              </>
            }
            glowColor="rgba(249, 115, 22, 0.15)"
          />
          <GridItem
            area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
            icon={<QrCode className="h-5 w-5 text-gray-400" />}
            title="QR Code Tracking"
            description={
              <>
                Each batch gets a tamper-evident QR sticker. On-site inspectors
                and
                <b className="text-amber-400"> citizens can scan</b> to verify
                authenticity instantly with any smartphone.
              </>
            }
            glowColor="rgba(251, 191, 36, 0.15)"
          />
          <GridItem
            area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
            icon={<TestTube className="h-5 w-5 text-gray-400" />}
            title="Lab Testing Integration"
            description={
              <>
                Third-party testing labs upload sample results with certificate
                hashes anchored on-chain.{" "}
                <b className="text-orange-500">
                  Failed tests trigger automatic holds
                </b>{" "}
                and alert project managers immediately.
              </>
            }
            glowColor="rgba(249, 115, 22, 0.15)"
          />
          <GridItem
            area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
            icon={<Shield className="h-5 w-5 text-gray-400" />}
            title="Fraud Prevention"
            description={
              <>
                Immutable blockchain records prevent material substitution.
                <b className="text-red-400"> Blacklist suppliers</b>{" "}
                automatically when fraud is detected.
              </>
            }
            glowColor="rgba(248, 113, 113, 0.15)"
          />
          <GridItem
            area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
            icon={<FileCheck className="h-5 w-5 text-gray-400" />}
            title="Public Audit Trail"
            description={
              <>
                Full chain of custody visible on public dashboard.
                <b className="text-yellow-500"> Procurement offices</b> and
                watchdog NGOs can export complete audit reports for any project.
              </>
            }
            glowColor="rgba(234, 179, 8, 0.15)"
          />
        </ul>
      </div>
    </section>
  );
}

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  glowColor: string;
}

const GridItem = ({
  area,
  icon,
  title,
  description,
  glowColor,
}: GridItemProps) => {
  return (
    <motion.li
      className={`min-h-[14rem] list-none ${area}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative h-full rounded-2xl border border-neutral-800/50 p-2 md:rounded-3xl md:p-3 group">
        <GlowingEffect
          spread={60}
          glow={true}
          disabled={false}
          proximity={96}
          inactiveZone={0.01}
        />

        {/* Custom enhanced glow overlay */}
        <div
          className="absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 70%)`,
          }}
        />

        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 bg-neutral-900/40 backdrop-blur-sm border border-neutral-800/30">
          <div className="relative flex flex-1 flex-col justify-between gap-3 z-10">
            <div className="w-fit rounded-lg border border-neutral-700/30 bg-neutral-800/30 p-3">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="font-sans text-xl md:text-2xl font-semibold text-white">
                {title}
              </h3>
              <p className="font-sans text-sm md:text-base text-gray-400 leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-700 to-transparent opacity-50" />
        </div>
      </div>
    </motion.li>
  );
};
