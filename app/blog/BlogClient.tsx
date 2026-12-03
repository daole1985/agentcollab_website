"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronDown } from "lucide-react";
import FadeInUp from "@/app/components/animations/FadeInUp";
import GlowButton from "@/app/components/GlowButton";
import { posts } from "./posts";
import { useLanguage } from "@/app/i18n/LanguageContext";

const INITIAL_COUNT = 4;
const LOAD_MORE_STEP = 6;

export default function BlogClient() {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <section
      id="blog"
      className="section-glow relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
        <FadeInUp className="max-w-lg mx-auto text-center flex flex-col gap-2.5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(216,231,242,0.07)] px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur-xl">
              <BookOpen className="h-3.5 w-3.5" />
              {t.blog.badge}
            </div>
          </div>
          <div>
            <h1 className="text-3xl md:text-[44px] leading-[1.25] font-medium">
              <span className="inline-block px-3 bg-[linear-gradient(138deg,#d5dbe6_51.657657657657666%,#04070d_166%)] bg-clip-text text-transparent">
                {t.blog.titlePrefix}{" "}
                <span className="font-serif-italic">
                  {t.blog.titleHighlight}
                </span>
              </span>
            </h1>
          </div>
          <p>{t.blog.subtitle}</p>
        </FadeInUp>

        <div className="mt-10 lg:mt-14 w-full max-w-[1000px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {visiblePosts.map((post, index) => (
              <FadeInUp key={post.slug} delay={(index % LOAD_MORE_STEP) * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="w-full max-w-xl mx-auto md:max-w-none md:mx-0 group flex h-full flex-col justify-between p-5 lg:p-8 bg-[#04070d] rounded-2xl border border-solid border-[rgba(216,231,242,0.07)] shadow-[rgba(207,231,255,0.2)_0px_2px_1px_0px_inset]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex px-3 py-1 text-sm text-white bg-[#10131c] rounded-lg p-3 shadow-[inset_0_1px_1px_rgba(207,231,255,0.2)]">
                        {post.category}
                      </span>
                      <span className="text-sm opacity-60">{post.date}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-medium text-white">
                      {post.title}
                    </h2>

                    <p className="mt-3 leading-relaxed tracking-[-0.02em] opacity-60 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 relative aspect-[5/3] w-full overflow-hidden rounded-xl border border-[rgba(216,231,242,0.07)] bg-[#0b101b]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Link>
              </FadeInUp>
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 lg:mt-12 flex justify-center">
              <GlowButton
                as="button"
                type="button"
                onClick={() =>
                  setVisibleCount((prev) =>
                    Math.min(prev + LOAD_MORE_STEP, posts.length),
                  )
                }
                endIcon={<ChevronDown size={18} />}
              >
                {t.blog.loadMore}
              </GlowButton>
            </div>
          )}
        </div>
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[4px] z-[4] bg-gradient-to-r from-[#04070d] via-[rgba(216,231,242,0.07)] to-[#04070d]"></div>
    </section>
  );
}
