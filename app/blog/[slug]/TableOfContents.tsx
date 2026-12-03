"use client";

import { List } from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageContext";

type TocItem = {
  id: string;
  heading: string;
  level: 2 | 3;
};

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const { t } = useLanguage();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const header = document.querySelector("header");
    const headerHeight = header ? header.getBoundingClientRect().height : 96;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  if (!items.length) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="mt-6 flex max-h-[400px] flex-col p-5 lg:p-6 bg-[#04070d] rounded-2xl border border-solid border-[rgba(216,231,242,0.07)] shadow-[rgba(207,231,255,0.2)_0px_2px_1px_0px_inset]"
    >
      <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-white">
        <List className="h-4 w-4" />
        <span>{t.blog.tableOfContents}</span>
      </div>

      <ul className="mt-4 space-y-2.5 overflow-y-auto pr-2">
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
            <button
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`group flex items-baseline gap-2.5 text-left ${
                item.level === 3 ? "text-xs opacity-60" : "text-sm opacity-80"
              } transition-colors hover:opacity-100`}
            >
              <span>{item.heading}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
