import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Post } from "@/data/blog";

export default function BlogCard({ post }: { post: Post }) {
  // Extract month and day if possible, or use full date
  const displayDate = post.date.includes(',') ? post.date.split(',')[0].toUpperCase() : post.date.toUpperCase();

  return (
    <div className="group flex flex-col h-full bg-white dark:bg-dark/50 border border-border rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 p-4 pb-8">
      <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden rounded-[1.5rem] mb-6 shadow-sm">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </Link>
      
      <div className="px-4 flex-1 flex flex-col">
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">
            {post.category}
          </span>
          <span className="text-[10px] text-gray-300">•</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
            {post.readTime}
          </span>
        </div>
        
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl md:text-2xl font-black mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2 tracking-tight">
            {post.title}
          </h3>
        </Link>
        <p className="text-secondary text-sm mb-8 line-clamp-3 leading-relaxed font-medium">
          {post.excerpt}
        </p>
        
        <div className="mt-auto flex items-center pt-6 space-x-3">
          <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-accent">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex items-center space-x-3 text-[10px] font-bold tracking-tight">
            <span className="text-dark dark:text-white uppercase whitespace-nowrap">{post.author.name}</span>
            <span className="text-gray-300 uppercase">{displayDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
