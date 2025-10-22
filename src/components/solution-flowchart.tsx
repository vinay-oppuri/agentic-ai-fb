"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SOLUTION_STEPS } from "@/lib/constants";

const SolutionFlowchart = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        className="flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {SOLUTION_STEPS.map((step, index) => (
          <div key={index} className="flex w-full flex-col items-center">
            <motion.div variants={itemVariants} className="w-full">
              <Card className="w-full text-center bg-card/80 shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>

            {index < SOLUTION_STEPS.length - 1 && (
              <motion.div
                className="my-4 flex h-16 items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 * (index + 1) }}
              >
                <ArrowDown className="h-8 w-8 animate-pulse text-primary/50" />
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default SolutionFlowchart;
