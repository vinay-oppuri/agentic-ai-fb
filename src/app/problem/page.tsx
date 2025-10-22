"use client";

import Link from "next/link";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PROBLEM_TEXT } from "@/lib/constants";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const ProblemPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="The Problem"
        description="Identifying the critical challenges and inefficiencies in modern market research that this project aims to solve."
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto max-w-4xl"
      >
        <Card className="overflow-hidden bg-card/80 shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-destructive" />
              <CardTitle className="font-headline text-2xl">Core Challenge</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-foreground/80">
              {PROBLEM_TEXT}
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="group ml-auto">
              <Link href="/solution">
                Explore The Solution
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default ProblemPage;
