"use client";

import PageHeader from "@/components/page-header";
import TeamCard from "@/components/team-card";
import { TEAM_MEMBERS } from "@/lib/constants";
import { motion } from "framer-motion";

const TeamPage = () => {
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
        title="Meet the Team"
        description="The researchers and engineers behind the Agentic Startup Research Assistant."
      />
      <motion.div
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {TEAM_MEMBERS.map((member, index) => (
          <motion.div key={index} variants={itemVariants}>
            <TeamCard
              name={member.name}
              role={member.role}
              image={member.image}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default TeamPage;
