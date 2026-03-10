import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts } from "@/data/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import Newsletter from "@/components/Newsletter";
import { Clock, Calendar, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: `${post.title} | TechPulse`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts
    .filter((p) => p.category === post.category && p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="pt-32">
        <article className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-accent text-primary text-sm font-bold rounded-full mb-6">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-secondary border-y border-border py-6 mb-12">
              <div className="flex items-center">
                <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3">
                  <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-bold text-dark dark:text-white leading-none">{post.author.name}</p>
                  <p className="text-xs">{post.author.role}</p>
                </div>
              </div>
              <div className="w-px h-8 bg-border hidden sm:block" />
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                {post.readTime}
              </div>
            </div>
          </div>

          <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden mb-16 shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-20 leading-relaxed text-secondary">
            {post.content}
            <p className="mt-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <blockquote className="border-l-4 border-primary pl-8 my-12 italic text-2xl text-dark dark:text-white font-medium">
              "Technology is best when it brings people together and solves real-world problems through innovative design."
            </blockquote>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Section elements and headings go here as well.
            </p>
          </div>

          <div className="flex items-center justify-between py-8 border-y border-border mb-20">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold text-dark dark:text-white">Share:</span>
              <button className="p-2 bg-accent text-primary rounded-full hover:bg-primary hover:text-white transition-all">
                <Twitter size={18} />
              </button>
              <button className="p-2 bg-accent text-primary rounded-full hover:bg-primary hover:text-white transition-all">
                <Facebook size={18} />
              </button>
              <button className="p-2 bg-accent text-primary rounded-full hover:bg-primary hover:text-white transition-all">
                <Linkedin size={18} />
              </button>
            </div>
            <button className="flex items-center text-sm font-bold text-primary hover:gap-2 transition-all">
              <Share2 size={18} className="mr-2" />
              Copy Link
            </button>
          </div>
          
          <div className="bg-light dark:bg-dark/30 rounded-3xl p-10 mb-32 flex flex-col md:row items-center gap-8">
            <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0 shadow-lg">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Written by {post.author.name}</h3>
              <p className="text-secondary leading-relaxed mb-6">
                {post.author.bio} Alex has been writing about software architecture and user experience for over a decade.
              </p>
              <div className="flex space-x-4">
                <Link href="/about" className="text-sm font-bold text-primary hover:underline">View Profile</Link>
                <Link href="#" className="text-sm font-bold text-primary hover:underline">All Articles</Link>
              </div>
            </div>
          </div>
        </article>

        <section className="px-6 py-20 bg-accent/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">Related Post</h2>
              <Link href="/blog" className="text-primary font-bold hover:underline">View All</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.length > 0 ? (
                relatedPosts.map((p) => <BlogCard key={p.id} post={p} />)
              ) : (
                posts.slice(0, 3).filter(p => p.slug !== slug).map((p) => <BlogCard key={p.id} post={p} />)
              )}
            </div>
          </div>
        </section>

        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
