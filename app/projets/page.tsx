"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import PageBanner from "@/components/global/PageBanner";
import { projectsData } from "@/lib/projects";
import ProjectFilters from "@/components/projects/ProjectFilters";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import ProjectPagination from "@/components/projects/ProjectPagination";

export default function ProjectsListingPage() {
  // Extract all unique categories
  const categories = Array.from(new Set(projectsData.map((p) => p.category)));
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const projectsPerPage = 8;

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(
    indexOfFirstProject,
    indexOfLastProject
  );

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      {/* Global reusable Hero component */}
      <PageBanner
        title={<>Nos Réalisations <br />& Projets</>}
        subtitle={<>Découvrez nos solutions concrètes pour <br />l&apos;essor économique.</>}
        imageSrc="/banner/project-page.png"
        imageAlt="Nos Réalisations"
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-16 pt-8">
        {/* Reusable Category Filters Carousel */}
        <ProjectFilters
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Reusable flat list grid for active projects */}
        <ProjectsGrid projects={currentProjects} />

        {/* Reusable Pagination */}
        <ProjectPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={paginate}
        />
      </main>

      <Footer />
    </div>
  );
}
