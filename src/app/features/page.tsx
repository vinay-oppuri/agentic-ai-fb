"use client";

import PageHeader from "@/components/page-header";
import FeatureCard from "@/components/feature-card";
import { KEY_FEATURES } from "@/lib/constants";
import Image from "next/image";

const FeaturesPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Key Features"
        description="Exploring the core functionalities that make our Agentic Research Assistant powerful and unique."
      />
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-1 gap-6">
          {KEY_FEATURES.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        <div className="hidden lg:block">
          <Image
            src="https://picsum.photos/seed/features/600/800"
            alt="Abstract representation of AI and data"
            data-ai-hint="abstract network"
            width={600}
            height={800}
            className="rounded-lg object-cover shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
