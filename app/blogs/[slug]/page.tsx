import React from "react";
import Link from "next/link";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import { blogsData } from "@/lib/blogs";
import { notFound } from "next/navigation";
import BlogDetailContent from "@/components/blogs/BlogDetailContent";
import BlogDetailSidebar from "@/components/blogs/BlogDetailSidebar";
import BlogCard from "@/components/ui/BlogCard";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const resolvedParams = await params;
  const blog = blogsData.find((b) => b.slug === resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  // Suggest other articles
  const otherBlogs = blogsData.filter((b) => b.slug !== resolvedParams.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      {/* Hero Header Section */}
      <section className="bg-[#0c2847] text-white pt-[140px] pb-12 md:pb-16 px-4 sm:px-8 md:px-16 lg:px-24 relative overflow-hidden">
        {/* Slanted green background shape */}
        <div
          className="absolute bg-gradient-to-br from-brand/20 to-transparent opacity-30 pointer-events-none z-0"
          style={{
            top: "-10%",
            right: "10%",
            width: "450px",
            height: "450px",
            clipPath: "polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-white mb-4 transition-colors"
          >
            ← Retour à tous les articles
          </Link>
          <div className="mb-4">
            <span className="bg-brand/20 text-brand px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              {blog.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-wider mb-3 leading-tight">
            {blog.title}
          </h1>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl font-medium max-w-3xl leading-relaxed">
            {blog.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          <BlogDetailContent blog={blog} />
          <BlogDetailSidebar benefits={blog.benefits} />
        </div>

        {/* Similar Articles section at the bottom */}
        {otherBlogs.length > 0 && (
          <div className="mt-12 md:mt-20 pt-10 md:pt-12 border-t border-gray-100">
            <h3 className="text-xl md:text-2xl font-bold text-[#0c2847] mb-6 md:mb-8 uppercase tracking-wider">
              Articles Recommandés
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-8">
              {otherBlogs.map((item) => (
                <BlogCard
                  key={item.slug}
                  slug={item.slug}
                  title={item.title}
                  image={item.image}
                  shortDesc={item.shortDesc}
                  date={item.date}
                  author={item.author}
                  category={item.category}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
