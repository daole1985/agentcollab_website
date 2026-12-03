"use client";

import { useState } from "react";
import { MessagesSquare, HelpCircle, ArrowUpRight } from "lucide-react";
import FadeInUp from "./animations/FadeInUp";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import GlassButton from "./GlassButton";
import { useLanguage } from "@/app/i18n/LanguageContext";

type Category = "miscellaneous" | "functioning" | "integrations";

export default function FAQ() {
  const { t } = useLanguage();
  const categories: { id: Category; label: string }[] = [
    { id: "miscellaneous", label: t.faq.categories.miscellaneous },
    { id: "functioning", label: t.faq.categories.functioning },
    { id: "integrations", label: t.faq.categories.integrations },
  ];
  const [active, setActive] = useState<Category>("miscellaneous");
  const items = t.faq.data[active];
  const activeIndex = categories.findIndex((c) => c.id === active);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (!element) return;

    const headerHeight = 80;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
    <section id="faq" className="section-glow overflow-hidden py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 relative z-10">
        <FadeInUp className="max-w-xl mx-auto text-center flex flex-col gap-2.5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(216,231,242,0.07)] px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur-xl">
              <MessagesSquare className="h-3.5 w-3.5" />
              {t.faq.badge}
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-[44px] leading-[1.25] font-medium">
              <span className="inline-block px-3 bg-[linear-gradient(138deg,#d5dbe6_51.657657657657666%,#04070d_166%)] bg-clip-text text-transparent">
                <span className="font-serif-italic">
                  {t.faq.titleHighlight}
                </span>{" "}
                {t.faq.titleSuffix}
              </span>
            </h2>
          </div>
          <p>{t.faq.subtitle}</p>
        </FadeInUp>
        <FadeInUp delay={0.2}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="inline-flex p-1 items-center bg-[#10131c] rounded-lg border border-solid border-[rgba(216,231,242,0.07)] shadow-[rgba(207,231,255,0.2)_0px_1px_1px_0px_inset] overflow-hidden whitespace-nowrap">
              <div className="w-full relative flex items-center">
                <span
                  className="absolute top-0 bottom-0 rounded-[6px] bg-[#04070d] transition-all duration-300"
                  style={{
                    width: `${100 / categories.length}%`,
                    left: `${(100 / categories.length) * activeIndex}%`,
                  }}
                />
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={`relative z-10 w-28 px-3 py-2 text-sm font-medium transition-colors ${
                      active === c.id ? "text-white" : ""
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>
        <div className="w-full max-w-2xl lg:max-w-[1000px] mx-auto mt-10 lg:mt-14 space-y-4">
          <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
            <FadeInUp className="lg:order-2">
              <Accordion
                type="single"
                collapsible
                defaultValue="i-0"
                key={active}
                className="space-y-3"
              >
                {items.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`i-${i}`}
                    className="px-6 bg-[#04070d] rounded-2xl border border-solid border-[rgba(216,231,242,0.07)] shadow-[rgba(207,231,255,0.2)_0px_2px_1px_0px_inset] overflow-hidden"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-5 text-base">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="leading-relaxed pb-5">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeInUp>
            <FadeInUp className="lg:order-1">
              <div className="sticky top-28 p-8 rounded-2xl border border-white/10 bg-[#04070D] shadow-[inset_0px_2px_1px_rgba(207,231,255,0.2)] text-center">
                <div className="mx-auto mb-5 h-12 w-12 flex items-center justify-center bg-[#10131c] rounded-lg shadow-[rgba(207,231,255,0.2)_0px_1px_1px_0px_inset,0px_0.796192px_0.796192px_-0.875px_rgba(87,133,179,0.48),0px_2.41451px_2.41451px_-1.75px_rgba(87,133,179,0.455),0px_6.38265px_6.38265px_-2.625px_rgba(87,133,179,0.4),0px_20px_20px_-3.5px_rgba(87,133,179,0.21)]">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-medium">
                  {t.faq.stillHaveQuestions}
                </h3>
                <p className="mt-2 text-sm">{t.faq.stillHaveQuestionsDesc}</p>
                <div className="mt-6 inline-block">
                  <GlassButton
                    as="button"
                    onClick={scrollToContact}
                    startIcon={<ArrowUpRight size={18} />}
                  >
                    {t.faq.contactUs}
                  </GlassButton>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </div>
      <div className="absolute left-0 right-0 bottom-0 h-[4px] z-[4] bg-gradient-to-r from-[#04070d] via-[rgba(216,231,242,0.07)] to-[#04070d]"></div>
    </section>
  );
}
