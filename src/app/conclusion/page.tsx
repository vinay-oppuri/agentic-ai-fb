"use client";

import Link from "next/link";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CONCLUSION_TEXT } from "@/lib/constants";
import { CheckCircle, Github } from "lucide-react";
import { motion } from "framer-motion";

const ConclusionPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Conclusion & Future Work"
        description="Summarizing the project's contributions and looking ahead to the next steps."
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
              <CheckCircle className="h-6 w-6 text-green-500" />
              <CardTitle className="font-headline text-2xl">Project Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-foreground/80">
              {CONCLUSION_TEXT}
            </p>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Interested in the technical details?
            </p>
            <Button asChild className="group">
              <Link href="https://github.com/firebase/genkit" target="_blank">
                <Github className="mr-2 h-4 w-4" />
                View GitHub Repo
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default ConclusionPage;
