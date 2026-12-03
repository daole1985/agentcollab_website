import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import FadeInUp from "@/app/components/animations/FadeInUp";
import { posts } from "../posts";
import TableOfContents from "./TableOfContents";

function toSectionId(heading: string, index: number) {
  const slug = heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || `section-${index + 1}`;
}

function extractTocAndInjectIds(html: string) {
  const tocItems: { id: string; heading: string; level: 2 | 3 }[] = [];
  const seenIds = new Map<string, number>();
  let index = 0;

  const contentHtml = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      const heading = inner.replace(/<[^>]+>/g, "").trim();
      const baseId = toSectionId(heading, index++);
      const count = (seenIds.get(baseId) ?? 0) + 1;
      seenIds.set(baseId, count);
      const id = count === 1 ? baseId : `${baseId}-${count}`;
      const level = tag.toLowerCase() === "h3" ? 3 : 2;
      tocItems.push({ id, heading, level });
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    },
  );

  return { contentHtml, tocItems };
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Agentcollab",
    };
  }

  return {
    title: `${post.title} | Agentcollab`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Agentcollab`,
      description: post.excerpt,
      url: `https://agentcollab.ai/blog/${post.slug}`,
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

  const { contentHtml, tocItems } = extractTocAndInjectIds(post.content);

  return (
    <section className="section-glow relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-[820px] mx-auto px-5 sm:px-6 relative z-10">
        <FadeInUp>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back To All Blogs
          </Link>

          <div className="mt-8 flex items-center justify-between gap-4 text-sm opacity-60">
            <span className="inline-flex px-3 py-1 text-sm text-white bg-[#10131c] rounded-lg p-3 shadow-[inset_0_1px_1px_rgba(207,231,255,0.2)]">
              {post.category}
            </span>
            <span>{post.date}</span>
          </div>

          <h1 className="mt-4 text-3xl md:text-[44px] leading-[1.25] font-medium text-white">
            {post.title}
          </h1>

          <TableOfContents items={tocItems} />
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="mt-8 relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-solid border-[rgba(216,231,242,0.07)] bg-[#0b101b] shadow-[rgba(207,231,255,0.2)_0px_2px_1px_0px_inset]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 820px) 100vw, 820px"
              className="object-cover"
            />
          </div>
        </FadeInUp>

        <article
          className="detail-post mt-10"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[4px] z-[4] bg-gradient-to-r from-[#04070d] via-[rgba(216,231,242,0.07)] to-[#04070d]"></div>
    </section>
  );
}
