import React from "react";
import Image from "next/image";
import { ProjectDetail } from "@/lib/projects";

interface ProjectDetailContentProps {
  project: ProjectDetail;
}

export default function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  return (
    <div className="w-full flex flex-col gap-10">
      {/* Primary Project Image Banner */}
      <div className="relative w-full h-[320px] md:h-[450px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
        <Image
          src={project.img}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
          priority
        />
      </div>

      {/* Case Study Grid */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-xl md:text-2xl font-bold text-[#0c2847]">Le Défi / Contexte</h2>
          <p className="text-gray-700 text-base leading-relaxed">{project.challenge}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xl md:text-2xl font-bold text-[#0c2847]">Notre Solution</h2>
          <p className="text-gray-700 text-base leading-relaxed">{project.solution}</p>
        </div>
      </div>
    </div>
  );
}
