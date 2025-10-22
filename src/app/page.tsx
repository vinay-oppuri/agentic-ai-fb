"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="relative flex h-[calc(100vh-5rem)] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid-slate-100/[0.05] dark:bg-grid-slate-700/[0.1]"></div>
      <motion.div
        className="container mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
          variants={itemVariants}
        >
          Agentic Startup Research Assistant
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          variants={itemVariants}
        >
          Dynamic Multi-Agent RAG System for Automated Market & Competitor
          Intelligence.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-8">
          <Button asChild size="lg" className="group">
            <Link href="/demo">
              Get Started <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
