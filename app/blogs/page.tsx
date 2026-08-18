import React from "react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import InnerPageHero from "@/components/global/InnerPageHero";
import BlogCard from "@/components/ui/BlogCard";
import { blogsData } from "@/lib/blogs";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      {/* Global reusable Hero component */}
      <InnerPageHero
        title="Actualités & Articles"
        subtitle="Suivez nos analyses, conseils et actualités sur la transformation technologique, énergétique et agricole en Afrique de l'Ouest."
      />

      {/* Blogs Grid Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
          {blogsData.map((blog) => (
            <BlogCard
              key={blog.slug}
              slug={blog.slug}
              title={blog.title}
              image={blog.image}
              shortDesc={blog.shortDesc}
              date={blog.date}
              author={blog.author}
              category={blog.category}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
