"use client";

import React from "react";
import Card from "@/components/ui/Card";
import { ProjectDetail } from "@/lib/projects";

interface ProjectsGridProps {
  projects: ProjectDetail[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
      {projects.map((project) => (
        <div key={project.slug} className="w-full">
          <Card
            variant="overlay"
            tag={project.tag}
            title={project.title}
            desc={project.desc}
            img={project.img}
            location={project.location}
            buttonText="Lire plus →"
            onCardClick={() => {
              window.location.href = `/projets/${project.slug}`;
            }}
          />
        </div>
      ))}
    </div>
  );
}
