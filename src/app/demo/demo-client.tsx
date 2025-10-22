"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getStartupInsights } from "./actions";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader, Download, Sparkles, BrainCircuit, Users, LineChart } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion, AnimatePresence } from "framer-motion";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Insights
        </>
      )}
    </Button>
  );
}

export function DemoClient() {
  const initialState = { message: null, errors: null, data: null };
  const [state, dispatch] = useFormState(getStartupInsights, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== "Success") {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  const handleDownload = () => {
    if (!state.data) return;
    const reportContent = `
# Startup Insight Report

## Market Analysis
${state.data.marketAnalysis}

## Competitor Analysis
${state.data.competitorAnalysis}

## Key Insights
${state.data.keyInsights}
    `;
    const blob = new Blob([reportContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'startup-insights-report.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <Card className="bg-card/80 shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <form action={dispatch} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="startupIdea" className="text-lg font-medium font-headline">Enter a startup idea</Label>
              <Textarea
                id="startupIdea"
                name="startupIdea"
                placeholder="e.g., A subscription box for artisanal coffee from around the world, curated by AI."
                rows={4}
                required
              />
              {state.errors?.startupIdea && (
                <p className="text-sm font-medium text-destructive">
                  {state.errors.startupIdea[0]}
                </p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-end gap-2">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {state.data && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-card/80 shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                  <h2 className="text-2xl font-bold font-headline">Generated Insights</h2>
                  <Button variant="outline" onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                  </Button>
                </div>
                <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-lg font-medium">
                      <div className="flex items-center gap-2">
                        <LineChart className="h-5 w-5 text-primary" />
                        Market Analysis
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap p-2">
                      {state.data.marketAnalysis}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="text-lg font-medium">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Competitor Analysis
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap p-2">
                      {state.data.competitorAnalysis}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="text-lg font-medium">
                      <div className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary" />
                        Key Insights
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap p-2">
                      {state.data.keyInsights}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
