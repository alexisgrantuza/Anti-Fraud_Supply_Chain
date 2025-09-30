import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Fingerprint from "./icons/fingerprint";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Demo", href: "#demo" },
  { name: "Contact", href: "#contact" },
];

const MaterialChainLogo = () => (
  <div className="relative z-50">
    <div className="flex items-center space-x-2">
      {/* Construction-themed Chain Links */}
      <div className="relative flex items-center">
        <motion.div
          className="w-8 h-8 relative"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* First hexagon - Orange theme */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-orange-500 to-amber-600 rounded-lg transform rotate-45 shadow-lg shadow-orange-500/30">
            <div className="absolute inset-0.5 bg-slate-900 rounded-lg">
              <div className="absolute inset-1 bg-gradient-to-br from-orange-400/20 to-amber-600/20 rounded-md"></div>
            </div>
          </div>

          {/* Chain link effect - Orange glow */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full transform -translate-x-1/2 -translate-y-1/2"
            animate={{
              boxShadow: [
                "0 0 10px rgba(251, 146, 60, 0.8)",
                "0 0 20px rgba(245, 158, 11, 0.8)",
                "0 0 10px rgba(251, 146, 60, 0.8)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Second connected hexagon - Complementary colors */}
        <motion.div
          className="w-6 h-6 relative -ml-2"
          whileHover={{ rotate: -180 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-orange-600 to-red-500 rounded-md transform rotate-12 shadow-lg shadow-amber-500/30">
            <div className="absolute inset-0.5 bg-slate-900 rounded-md">
              <div className="absolute inset-1 bg-gradient-to-br from-amber-600/20 to-red-500/20 rounded-sm"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Brand Name - Updated for public works */}
      <div className="flex flex-col">
        <span className="text-xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-amber-600 bg-clip-text text-transparent tracking-tight">
          MaterialChain
        </span>
        <span className="text-xs text-gray-400 tracking-wider -mt-1">
          PUBLIC WORKS
        </span>
      </div>
    </div>

    {/* Glow effect - Orange theme */}
    <div className="absolute -inset-2 bg-gradient-to-r from-orange-400/20 via-orange-500/20 to-amber-600/20 rounded-lg blur-xl opacity-30"></div>
  </div>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.95)"]
  );
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const fingerprintRef = useRef<SVGSVGElement | null>(null);

  // Clean up animation timeouts
  useEffect(() => {
    const fingerprintElement = fingerprintRef.current;
    return () => {
      if (fingerprintElement) {
        const paths = fingerprintElement.querySelectorAll("path");
        paths.forEach((path) => {
          path.style.animation = "none";
        });
      }
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(scrollY.get() > 50);
    const unsubscribe = scrollY.on("change", updateScrolled);
    return unsubscribe;
  }, [scrollY]);

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-800/50 transition-all duration-300 "
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Left Side */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-shrink-0"
          >
            <MaterialChainLogo />
          </motion.div>

          {/* Center Navigation - Desktop */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Login Button - Right Side */}
          <div className="hidden md:flex items-center">
            <Button
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50 w-full justify-start font-medium text-sm cursor-pointer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Fingerprint
                key={isHovering ? "hovering" : "not-hovering"} // Add this key prop
                fingerprintRef={fingerprintRef}
                isHovering={isHovering}
              />
              <Link to="/login">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-gray-800/50"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            className="md:hidden bg-black/95 backdrop-blur-xl rounded-lg mt-2 p-4 border border-gray-800"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium py-2 px-3 rounded-md text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-2 border-t border-gray-800">
                <Button
                  variant="ghost"
                  className="text-gray-300 hover:text-white hover:bg-gray-800/50 w-full justify-start font-medium text-sm cursor-pointer"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Fingerprint
                    fingerprintRef={fingerprintRef}
                    isHovering={isHovering}
                  />
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
