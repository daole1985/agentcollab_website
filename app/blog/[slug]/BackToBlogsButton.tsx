"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageContext";

export default function BackToBlogsButton() {
  const { t } = useLanguage();

  return (
    <Link
      href="/blog"
      className="inline-flex items-center gap-2 text-xs font-medium hover:text-white"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      {t.blog.backToAll}
    </Link>
  );
}
