"use client";

import PageHeader from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ABSTRACT_TEXT } from "@/lib/constants";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";

const AbstractPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Abstract"
        description="A concise summary of the research project, its objectives, and key innovations."
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto max-w-4xl"
      >
        <Card className="overflow-hidden bg-card/80 shadow-lg backdrop-blur-sm">
          <div className="h-1 bg-gradient-to-r from-primary to-accent"></div>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline text-2xl">Project Abstract</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-foreground/80">
              {ABSTRACT_TEXT}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AbstractPage;
