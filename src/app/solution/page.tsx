"use client";

import PageHeader from "@/components/page-header";
import SolutionFlowchart from "@/components/solution-flowchart";

const SolutionPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Proposed Solution"
        description="An overview of the agentic system's architecture, showcasing the flow from user query to intelligent insight."
      />
      <SolutionFlowchart />
    </div>
  );
};

export default SolutionPage;
