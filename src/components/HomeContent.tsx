"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeaturedSection from "@/components/FeaturedSection";
import BlogCard from "@/components/BlogCard";
import CategoryPills from "@/components/CategoryPills";
import { posts } from "@/data/blog";
import { Layers, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomeContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const featuredPost = posts.find(post => post.featured) || posts[0];

  return (
    <>
      <Navbar />
      <main className="bg-light dark:bg-dark min-h-screen">
        <FeaturedSection post={featuredPost} />
        
        <section className="px-6 py-12 max-w-7xl mx-auto">
          {/* Explore Topics Header */}
          <div className="flex items-center space-x-4 mb-10">
            <div className="w-12 h-12 bg-white dark:bg-dark/50 border border-border shadow-sm rounded-2xl flex items-center justify-center text-primary">
              <Layers size={24} />
            </div>
            <h2 className="text-2xl font-black tracking-tight text-dark dark:text-white">Explore Topics</h2>
          </div>

          <div className="mb-20 overflow-visible">
            <CategoryPills 
              activeCategory={activeCategory} 
              onCategoryChange={setActiveCategory} 
            />
          </div>
          
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black tracking-tight">Latest Insights</h2>
            <Link href="/blog" className="flex items-center text-xs font-black uppercase tracking-widest text-primary hover:gap-2 transition-all">
               View All Posts
               <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-32 bg-accent/20 rounded-[3rem] border-2 border-dashed border-primary/20">
              <h3 className="text-2xl font-black mb-2">No results matching your pulse</h3>
              <p className="text-secondary font-bold">Check back later for fresh insights.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
