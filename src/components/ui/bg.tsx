"use client";
import React from "react";
import { motion } from "framer-motion";
import { BackgroundPaths } from "./background-paths";
import { Button } from "@/components/ui/button";

export function LampDemo() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
      <BackgroundPaths title="Build lamps the right way" />
      <motion.div
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative z-10"
      >
        <Button variant="hero" size="lg" className="mt-8">
          Get Started
        </Button>
      </motion.div>
    </div>
  );
}
