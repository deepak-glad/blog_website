import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { Post } from "@/data/blog";

export default function FeaturedSection({ post }: { post: Post }) {
  return (
    <section className="px-6 pt-32 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0F172A] min-h-[500px] md:min-h-[600px] flex items-center">
          {/* Background with Technical Pattern */}
          <div className="absolute inset-0 z-0">
            {/* Grid/Circuit Pattern */}
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10h80v80h-80z' fill='none' stroke='%237C3AED' stroke-width='0.5' stroke-opacity='0.2'/%3E%3Cpath d='M50 0v100M0 50h100' stroke='%237C3AED' stroke-width='0.5' stroke-opacity='0.1'/%3E%3Ccircle cx='50' cy='50' r='2' fill='%237C3AED' fill-opacity='0.3'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px'
            }} />
            
            {/* Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.15)_0%,_transparent_70%)]" />
            
            {/* Featured Image Overlay (Faded) */}
            <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
              <Image 
                src={post.image} 
                alt="" 
                fill 
                className="object-cover mix-blend-overlay opacity-40 brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0F172A]/80 to-[#0F172A]" />
            </div>
          </div>

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg mb-8 shadow-lg shadow-primary/20">
              Featured Story
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[1.05] tracking-tight text-balance">
              {post.title}
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl font-medium">
              {post.excerpt}
            </p>
            
            <Link 
              href={`/blog/${post.slug}`}
              className="group inline-flex items-center bg-primary hover:bg-purple-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 shadow-xl shadow-primary/20 hover:scale-[1.02]"
            >
              Read Full Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
