"use client";

import PageHeader from "@/components/page-header";
import { DemoClient } from "./demo-client";

const DemoPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Interactive Demo"
        description="Experience the power of agentic research. Enter a startup idea below to generate automated market and competitor intelligence."
      />
      <div className="mx-auto max-w-4xl">
        <DemoClient />
      </div>
    </div>
  );
};

export default DemoPage;
