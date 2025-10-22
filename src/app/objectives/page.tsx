"use client";

import PageHeader from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OBJECTIVES } from "@/lib/constants";
import { motion } from "framer-motion";

const ObjectivesPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Project Objectives"
        description="The key goals and milestones that guide the development of the Agentic Startup Research Assistant."
      />
      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {OBJECTIVES.map((objective, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className="h-full bg-card/80 shadow-lg backdrop-blur-sm transition-all hover:shadow-primary/20 hover:shadow-2xl">
              <CardHeader className="flex flex-row items-center space-x-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <objective.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-lg">
                  {objective.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {objective.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ObjectivesPage;
