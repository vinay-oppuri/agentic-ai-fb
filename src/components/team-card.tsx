"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface TeamCardProps {
  name: string;
  role: string;
  image: string;
}

const TeamCard = ({ name, role, image }: TeamCardProps) => {
  return (
    <Card className="overflow-hidden text-center transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
          <Image
            src={image}
            alt={`Profile picture of ${name}`}
            data-ai-hint="person portrait"
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-headline text-lg font-bold">{name}</h3>
        <p className="text-sm text-primary">{role}</p>
      </CardContent>
    </Card>
  );
};

export default TeamCard;
