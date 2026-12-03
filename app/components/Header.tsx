"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Sparkles, Menu, X, Globe, ChevronDown, Check } from "lucide-react";
import GlassButton from "./GlassButton";
import GlowButton from "./GlowButton";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage, type Locale } from "@/app/i18n/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale: language, setLocale: setLanguage, t } = useLanguage();

  const links = [
    { label: t.header.nav.about, id: "about" },
    { label: t.header.nav.pricing, id: "pricing" },
    { label: t.header.nav.affiliate, href: "/partners" },
    { label: t.header.nav.blog, href: "/blog" },
    { label: t.header.nav.contact, id: "contact" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Language
  const languages: { code: Locale; label: string }[] = [
    { code: "EN", label: "English" },
    { code: "VI", label: "Vietnamese" },
    { code: "FR", label: "Français" },
  ];
  const [openLanguage, setOpenLanguage] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateCanHover = () => {
      setCanHover((prev) => {
        if (prev !== mediaQuery.matches) {
          setOpenLanguage(false);
        }
        return mediaQuery.matches;
      });
    };

    updateCanHover();
    mediaQuery.addEventListener("change", updateCanHover);

    return () => {
      mediaQuery.removeEventListener("change", updateCanHover);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent | TouchEvent) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setOpenLanguage(false); // Đóng popup
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // handle scroll header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lắng nghe section active
  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setActiveSection(customEvent.detail);
    };

    window.addEventListener("section-change", handler);

    return () => {
      window.removeEventListener("section-change", handler);
    };
  }, []);

  // reset section khi sang page khác
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
    }
  }, [pathname]);

  const scrollTo = (id: string) => {
    setOpen(false);
    setActiveSection(id);

    if (pathname === "/") {
      const element = document.getElementById(id);
      if (!element) return;

      const headerHeight = 68;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });

      return;
    }

    router.push(`/?section=${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-300 ${scrolled || open ? "bg-[rgba(8, 9, 10, 0.75)] [box-shadow:0_1px_0_rgba(216,231,242,0.07)] backdrop-blur-xl" : "lg:py-4"}`}
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <nav className="flex items-center justify-between py-2.5">
              {/* Logo */}
              <Link
                href="/"
                className="w-12 h-12 md:w-52 md:h-16 flex items-center gap-2"
              >
                <Image
                  src="/images/logo-icon.png"
                  alt="agentcollab"
                  width={48}
                  height={32}
                  priority
                  className="block h-8 w-auto"
                />

                <Image
                  src="/images/logo.png"
                  alt="agentcollab"
                  width={150}
                  height={24}
                  priority
                  className="hidden md:block h-6 w-auto"
                />
              </Link>

              <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-xl">
                {links.map((link) => {
                  const isActive = link.href
                    ? pathname === link.href
                    : activeSection === link.id;

                  return link.href ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => link.id && scrollTo(link.id)}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden lg:flex items-center gap-3">
                  {/* Language Selector */}
                  <div
                    ref={languageRef}
                    className="w-14 shrink-0 relative text-xs"
                    onMouseEnter={() => {
                      if (canHover) setOpenLanguage(true);
                    }}
                    onMouseLeave={() => {
                      if (canHover) setOpenLanguage(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!canHover) setOpenLanguage((prev) => !prev);
                      }}
                      className="w-full flex h-5 items-center justify-end gap-1 font-medium text-white"
                    >
                      <Globe className="h-4 w-4" />
                      <span>{language}</span>

                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          !canHover && openLanguage ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openLanguage && (
                      <div className="absolute right-0 top-5 z-20 pt-[10px]">
                        <div
                          ref={popupRef}
                          className="w-36 p-2 overflow-hidden rounded-2xl border border-solid border-[#4078a820] bg-[#04070d] shadow-[rgba(166,218,255,0.15)_0px_1px_1px_0px_inset] flex flex-col gap-1"
                        >
                          {languages.map((item) => {
                            const active = item.code === language;

                            return (
                              <button
                                key={item.code}
                                type="button"
                                onClick={() => {
                                  setLanguage(item.code);
                                  setOpenLanguage(false);
                                }}
                                className={`flex w-full items-center justify-between rounded-xl px-3 py-1 transition ${active ? "backdrop-blur-[5px] border border-[rgba(216,231,242,0.1)] bg-[linear-gradient(180deg,#10131c_0%,rgba(255,255,255,0.07)_100%)] shadow-[inset_0_-0.48px_0.48px_-1.25px_rgba(0,0,0,.68),inset_0_-1.83px_1.83px_-2.5px_rgba(0,0,0,.6),inset_0_-8px_8px_-3.75px_rgba(0,0,0,.24)]" : "hover:text-white"}`}
                              >
                                <span>{item.label}</span>

                                {active && <Check className="h-4 w-4" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <GlassButton
                    href="https://cibot.agentcollab.ai/login"
                    target="_blank"
                  >
                    {t.header.signIn}
                  </GlassButton>
                  <GlassButton
                    className="!border-[#a6daff]/50 !bg-[radial-gradient(circle_at_25%_15%,#a6daff_0%,#7daed2_35%,#5785b3_100%)] !text-white !shadow-[0_0_20px_rgba(166,218,255,0.2)] !transition-all !duration-300 !ease-out hover:!bg-[radial-gradient(circle_at_25%_15%,#bde5ff_0%,#94c5e8_35%,#6f9bc5_100%)] hover:!shadow-[0_0_24px_rgba(166,218,255,0.28)] hover:!brightness-[1.03]"
                    href="https://cibot.agentcollab.ai/register"
                    target="_blank"
                    startIcon={<Sparkles className="h-4 w-4" />}
                  >
                    {t.header.freeTrial}
                  </GlassButton>
                </div>
                <div className="flex items-center gap-0.5 lg:hidden">
                  <a
                    href="https://cibot.agentcollab.ai/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="p-2 text-sm text-left text-[#d5dbe6] transition-colors hover:text-white"
                  >
                    {t.header.signIn}
                  </a>
                  <span className="h-3.5 w-px bg-white/20" />
                  <a
                    href="https://cibot.agentcollab.ai/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="p-2 text-sm text-left text-[#d5dbe6] transition-colors hover:text-white"
                  >
                    {t.header.freeTrial}
                  </a>
                </div>
                <button
                  ref={buttonRef}
                  onClick={() => setOpen((v) => !v)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
                >
                  {open ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </div>
            </nav>

            {open && (
              <motion.div
                ref={menuRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative pb-5 flex flex-col items-center gap-1 text-left lg:hidden"
              >
                {links.map((link) => {
                  const isActive = link.href
                    ? pathname === link.href
                    : activeSection === link.id;

                  return link.href ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`px-4 py-2.5 font-medium transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => link.id && scrollTo(link.id)}
                      className={`px-4 py-2.5 font-medium transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
                {/* Language Selector */}
                <div
                  ref={languageRef}
                  className="text-xs"
                  onMouseEnter={() => {
                    if (canHover) setOpenLanguage(true);
                  }}
                  onMouseLeave={() => {
                    if (canHover) setOpenLanguage(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!canHover) setOpenLanguage((prev) => !prev);
                    }}
                    className="mx-auto flex items-center gap-1 px-4 py-2.5 font-medium text-white"
                  >
                    <Globe className="h-4 w-4" />
                    <span>{language}</span>

                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        !canHover && openLanguage ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openLanguage && (
                    <div
                      ref={popupRef}
                      className="w-36 p-2 overflow-hidden rounded-2xl border border-solid border-[#4078a820] bg-[#04070d] shadow-[rgba(166,218,255,0.15)_0px_1px_1px_0px_inset] flex flex-col gap-1"
                    >
                      {languages.map((item) => {
                        const active = item.code === language;

                        return (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => {
                              setLanguage(item.code);
                              setOpenLanguage(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-1 transition ${active ? "backdrop-blur-[5px] border border-[rgba(216,231,242,0.1)] bg-[linear-gradient(180deg,#10131c_0%,rgba(255,255,255,0.07)_100%)] shadow-[inset_0_-0.48px_0.48px_-1.25px_rgba(0,0,0,.68),inset_0_-1.83px_1.83px_-2.5px_rgba(0,0,0,.6),inset_0_-8px_8px_-3.75px_rgba(0,0,0,.24)]" : "hover:text-white"}`}
                          >
                            <span>{item.label}</span>

                            {active && <Check className="h-4 w-4" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="pointer-events-none absolute bottom-[-249px] left-1/2 z-[4] h-[499px] w-[793px] -translate-x-1/2 -rotate-[13deg] flex-none rounded-[10px] opacity-[0.35] blur-[36px] bg-[radial-gradient(50%_50%_at_50%_50%,#d5dbe6_0%,rgba(166,218,255,0.4)_40%,rgba(4,7,13,0)_100%)]"></div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.header>
    </>
  );
}
