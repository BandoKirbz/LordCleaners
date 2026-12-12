"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QuoteModal from "./components/QuoteModal";
import ServiceDetailModal from "./components/ServiceDetailModal";
import ChatbotWidget from "./components/ChatbotWidget";
import {
  AIRBNB_ADDONS,
  DEEP_ADDON,
  DISCOUNTS,
  MOVE_IN_OUT_ADDON,
  SQFT_TIERS,
  extraBathroomNote,
  formatPrice,
  lowestPriceText,
  recurringDiscountText,
  tierPriceText,
} from "@/lib/pricing";
import FaqList from "./components/FaqList";
import PricingTabs from "./components/PricingTabs";
import {
  Sparkles,
  Shield,
  CheckCircle2,
  Clock,
  ArrowRight,
  Droplets,
  Zap,
  Home as HomeIcon,
  Calendar,
  Award,
  Heart,
  MapPin,
  Mail,
  Phone,
  X,
  Menu,
} from "lucide-react";
import Link from "next/link";
import {
  AI_CALL_NOTE,
  CANCELLATION_NOTE,
  DISCOUNT_STACK_NOTE,
  FOUNDING_OFFER_END_SHORT,
  FOUNDING_OFFER_TEXT,
  VETTING_NOTE,
  ECO_NOTE,
  GUARANTEE_TEXT,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRICE_PROMISE,
  PRIMARY_CTA,
  REQUEST_NOTE,
} from "@/lib/site";
import { SERVICE_AREA_LINE, SERVICE_AREA_SHORT } from "@/lib/serviceArea";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [selectedServiceType, setSelectedServiceType] = useState<
    "standard" | "deep" | "moveInOut" | "airbnb" | null
  >(null);
  const [preSelectedService, setPreSelectedService] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        isMobileMenuOpen &&
        !target.closest("nav") &&
        !target.closest("button[aria-label='Toggle mobile menu']")
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Prevent body scroll when mobile menu is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMobileNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    // Small delay to allow menu to close before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  // Render placeholder during SSR to prevent hydration mismatches
  const IconPlaceholder = ({ className }: { className: string }) => (
    <div className={className} aria-hidden="true" />
  );
  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b border-neutral-light ${
          isMobileMenuOpen ? "bg-white" : "bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 group">
              {mounted ? (
                <div className="relative">
                  <Sparkles className="w-6 h-6 text-primary-blue group-hover:rotate-12 transition-transform duration-300" />
                  <div className="absolute inset-0 w-6 h-6 text-primary-blue/30 blur-sm">
                    <Sparkles className="w-full h-full" />
                  </div>
                </div>
              ) : (
                <IconPlaceholder className="w-6 h-6" />
              )}
              <span className="text-xl font-extrabold text-neutral-dark bg-gradient-to-r from-neutral-dark to-primary-blue bg-clip-text text-transparent">
                Lord Cleaners
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8 whitespace-nowrap text-sm lg:text-base">
              <a
                href="#services"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                Services
              </a>
              <a
                href="#pricing"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                How It Works
              </a>
              <a
                href="#about"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                About
              </a>
              <a
                href="#faq"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                FAQ
              </a>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="hidden md:flex items-center gap-2 bg-primary-blue text-white px-6 py-3 rounded-full font-bold hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl"
            >
              {PRIMARY_CTA}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-neutral-dark p-2 hover:bg-neutral-light rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {mounted ? (
                isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )
              ) : (
                <div className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-neutral-light bg-white">
              <div className="px-4 py-4 space-y-1">
                <button
                  onClick={() => handleMobileNavClick("services")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  Services
                </button>
                <button
                  onClick={() => handleMobileNavClick("pricing")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  Pricing
                </button>
                <button
                  onClick={() => handleMobileNavClick("how-it-works")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  How It Works
                </button>
                <button
                  onClick={() => handleMobileNavClick("about")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  About
                </button>
                <button
                  onClick={() => handleMobileNavClick("faq")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  FAQ
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsQuoteModalOpen(true);
                  }}
                  className="w-full mt-2 px-4 py-3 bg-primary-blue text-white rounded-lg font-bold hover:bg-primary-blue-hover transition-all shadow-lg"
                >
                  {PRIMARY_CTA}
                </button>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 px-4 pt-3 font-bold text-neutral-dark"
                >
                  <Phone className="w-4 h-4" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-light-blue via-white to-secondary-light-blue pt-20 pb-6 md:pb-12 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Decorative floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating sparkles */}
          {mounted && (
            <>
              <div
                className="absolute top-20 left-10 w-2 h-2 bg-primary-blue/20 rounded-full animate-pulse"
                style={{ animationDelay: "0s", animationDuration: "3s" }}
              />
              <div
                className="absolute top-40 right-20 w-1.5 h-1.5 bg-accent-cyan/30 rounded-full animate-pulse"
                style={{ animationDelay: "1s", animationDuration: "4s" }}
              />
              <div
                className="absolute bottom-40 left-1/4 w-2.5 h-2.5 bg-primary-blue/15 rounded-full animate-pulse"
                style={{ animationDelay: "2s", animationDuration: "3.5s" }}
              />
              <div
                className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent-gold/20 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s", animationDuration: "2.5s" }}
              />
            </>
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-5 lg:gap-16 items-center">
            {/* Left Column. On mobile its children join the grid so the photo can sit under the headline. */}
            <div className="contents lg:block lg:space-y-8">
              {/* Location */}
              <div className="order-1 flex items-center gap-2">
                <div className="w-3 h-3 bg-green-600 rounded-full" aria-hidden="true"></div>
                <span className="text-sm font-medium text-neutral-gray">
                  {SERVICE_AREA_SHORT} ·{" "}
                  <a href="#service-areas" className="font-semibold text-primary-blue underline">
                    See all areas
                  </a>
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="order-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-neutral-dark">
                Your space,
                <br />
                <span className="text-primary-blue">spotless.</span>
                <br />
                Zero stress.
              </h1>

              {/* Subheadline */}
              <p className="order-3 text-lg lg:text-xl text-neutral-gray leading-relaxed">
                We match you with independent local cleaners. Tell us about your
                space and get your price, online or by phone.
              </p>

              {/* Value props */}
              <div className="order-7 flex flex-wrap items-center gap-4 lg:gap-6">
                <div className="flex items-center gap-2 group/badge hover:scale-105 transition-transform">
                  <div className="p-1.5 rounded-lg bg-secondary-light-blue group-hover/badge:bg-primary-blue/10 transition-colors">
                    {mounted ? (
                      <Shield className="w-4 h-4 text-primary-blue group-hover/badge:scale-110 transition-transform" />
                    ) : (
                      <IconPlaceholder className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-dark">
                    Independent Local Cleaners
                  </span>
                </div>
                <div className="flex items-center gap-2 group/badge hover:scale-105 transition-transform">
                  <div className="p-1.5 rounded-lg bg-secondary-light-blue group-hover/badge:bg-primary-blue/10 transition-colors">
                    {mounted ? (
                      <CheckCircle2 className="w-4 h-4 text-primary-blue group-hover/badge:scale-110 transition-transform" />
                    ) : (
                      <IconPlaceholder className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-dark">
                    Free Re-Clean Guarantee
                  </span>
                </div>
                <div className="flex items-center gap-2 group/badge hover:scale-105 transition-transform">
                  <div className="p-1.5 rounded-lg bg-secondary-light-blue group-hover/badge:bg-primary-blue/10 transition-colors">
                    {mounted ? (
                      <Clock className="w-4 h-4 text-primary-blue group-hover/badge:scale-110 transition-transform" />
                    ) : (
                      <IconPlaceholder className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-dark">
                    Upfront Pricing
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div id="hero-cta" className="order-5">
                <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="group flex items-center justify-center gap-2 bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl"
                >
                  {PRIMARY_CTA}
                  {mounted ? (
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5" />
                  )}
                </button>
                {/* Phones get Call in the bottom bar, so this is for larger screens */}
                <a
                  href={PHONE_HREF}
                  className="hidden sm:flex items-center justify-center gap-2 bg-white text-neutral-dark px-8 py-4 rounded-full font-bold text-lg border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all"
                >
                  Call {PHONE_DISPLAY}
                </a>
                </div>
                <p className="mt-3 text-sm font-medium text-neutral-dark">{REQUEST_NOTE}</p>
                <p className="mt-1 text-xs text-neutral-gray">{AI_CALL_NOTE}</p>
              </div>

              {/* Price line */}
              <div className="order-4 text-neutral-gray">
                <p className="text-lg font-bold text-neutral-dark">
                  From {lowestPriceText("standard")}*{" "}
                  <span className="text-sm font-medium text-neutral-gray">
                    (standard clean, {SQFT_TIERS[0].label.toLowerCase()})
                  </span>
                </p>
                <p className="text-sm font-semibold text-primary-blue">
                  {FOUNDING_OFFER_TEXT}
                </p>
                <p className="text-sm">*Price moves with home size, bathrooms and condition</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="relative order-6 lg:order-none">
              {/* Hero Image with Cleaning Photo */}
              <div className="relative w-full aspect-[16/10] md:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl group">
                {/* Photo: Curtis Adams on Pexels (free Pexels license)
                    https://www.pexels.com/photo/modern-white-kitchen-with-natural-light-36777880/ */}
                <Image
                  src="/hero-clean-kitchen.jpg"
                  alt="Bright, freshly cleaned white kitchen"
                  fill
                  // Framed to leave the cookbook on the right-hand counter out of shot
                  className="object-cover object-left origin-left scale-[1.32] lg:scale-100 lg:object-[20%_center]"
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 132vw, 864px"
                />

                {/* Gradient overlay for better text readability and brand color */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/15 via-primary-blue/5 to-transparent"></div>

                {/* Subtle animated overlay pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div
                    className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"
                    style={{ animationDuration: "4s" }}
                  />
                  <div
                    className="absolute bottom-20 right-20 w-40 h-40 bg-accent-cyan rounded-full blur-3xl animate-pulse"
                    style={{ animationDuration: "5s", animationDelay: "1s" }}
                  />
                </div>

                {/* Decorative cleaning-themed elements */}
                <div className="absolute top-6 right-6 z-10">
                  {mounted && (
                    <div className="flex flex-col items-end gap-2">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg group-hover:scale-110 transition-transform">
                        <Sparkles className="w-6 h-6 text-primary-blue" />
                      </div>
                      <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md">
                        <Droplets className="w-4 h-4 text-accent-cyan animate-pulse" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Grand Opening Special Card */}
              <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 bg-white rounded-xl shadow-xl p-3 md:p-4 flex flex-col gap-1 md:gap-2 md:min-w-[180px] border-2 border-primary-blue/20 hover:border-primary-blue/40 transition-all hover:scale-105">
                <span className="self-start rounded-full bg-primary-blue px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Grand Opening
                </span>
                <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-primary-blue to-accent-cyan bg-clip-text text-transparent">
                  {DISCOUNTS.firstClean}% OFF
                </div>
                <div className="text-xs text-neutral-gray">
                  Founding customers · first clean
                  <br />
                  through {FOUNDING_OFFER_END_SHORT}
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-gold/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent-cyan/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Low-risk summary */}
      <section aria-labelledby="low-risk-title" className="py-6 md:py-10 lg:py-14 bg-white border-b border-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="low-risk-title" className="text-lg md:text-2xl font-extrabold text-neutral-dark mb-3 md:mb-6 text-center">
            New here? Here&apos;s why it&apos;s low-risk
          </h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
            {[
              { title: "Pay after the clean", body: "By card, Venmo, Zelle or cash, once you've seen the results." },
              { title: "Price upfront", body: "You get your price before anyone arrives." },
              { title: "Free re-clean", body: GUARANTEE_TEXT },
              { title: "Local owners, by phone", body: `Call or text ${PHONE_DISPLAY}.` },
            ].map((item) => (
              <li key={item.title} className="rounded-2xl border-2 border-neutral-light p-3 md:p-5">
                <h3 className="flex items-start gap-1.5 text-sm md:text-base font-bold text-neutral-dark mb-1">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 mt-0.5 text-primary-blue flex-shrink-0" />
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-gray">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="pt-10 pb-4 md:pt-20 md:pb-8 lg:pt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-dark mb-2 md:mb-4">
              Our Services
            </h2>
            <p className="text-base md:text-xl text-neutral-gray">
              Four services, priced by home size
            </p>
            <p className="mt-2 text-sm text-neutral-gray">{ECO_NOTE}</p>
            <p className="mt-2 text-xs font-semibold text-primary-blue md:hidden">
              Swipe to see all four services →
            </p>
          </div>

          {/* Phones: a swipeable row with the next card peeking. Native scrolling, no script. */}
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
            {/* Standard Cleaning */}
            <div className="flex w-[82%] sm:w-[46%] shrink-0 snap-start flex-col md:w-auto bg-white rounded-2xl border-2 border-neutral-light p-5 md:p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Most Popular Badge */}
              <div className="absolute top-4 right-4 bg-accent-gold text-neutral-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Award className="w-3 h-3" />
                Routine Upkeep
              </div>
              <div className="mb-3 md:mb-6">
                {mounted ? (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Sparkles className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-12 h-12 md:w-16 md:h-16" />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-neutral-dark mb-2">
                Standard Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From {lowestPriceText("standard")}*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Based on square footage
                </p>
              </div>
              <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                {[
                  "Dusting and vacuuming all rooms",
                  "Kitchen and bathroom cleaning",
                  "Trash removal and surface wiping",
                  "Perfect for regular maintenance",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {mounted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    ) : (
                      <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                    )}
                    <span className="text-neutral-gray text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setSelectedServiceType("standard");
                  setIsServiceModalOpen(true);
                }}
                className="mt-auto w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Deep Cleaning */}
            <div className="flex w-[82%] sm:w-[46%] shrink-0 snap-start flex-col md:w-auto bg-white rounded-2xl border-2 border-neutral-light p-5 md:p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Best Value Badge */}
              <div className="absolute top-4 right-4 bg-green-800 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Best Value for First Clean
              </div>
              <div className="mb-3 md:mb-6">
                {mounted ? (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Zap className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-12 h-12 md:w-16 md:h-16" />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-neutral-dark mb-2">
                Deep Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From {lowestPriceText("deep")}*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Standard price + {formatPrice(DEEP_ADDON)}
                </p>
              </div>
              <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                {[
                  "Everything in standard cleaning",
                  "Baseboards, cabinet fronts, door frames",
                  "Blinds and detailed fixtures",
                  "Ideal for seasonal refresh",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {mounted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    ) : (
                      <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                    )}
                    <span className="text-neutral-gray text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setSelectedServiceType("deep");
                  setIsServiceModalOpen(true);
                }}
                className="mt-auto w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Move In/Out Cleaning */}
            <div className="flex w-[82%] sm:w-[46%] shrink-0 snap-start flex-col md:w-auto bg-white rounded-2xl border-2 border-neutral-light p-5 md:p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Perfect for Movers Badge */}
              <div className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Moving Day Ready
              </div>
              <div className="mb-3 md:mb-6">
                {mounted ? (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Calendar className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-12 h-12 md:w-16 md:h-16" />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-neutral-dark mb-2">
                Move In/Out Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From {lowestPriceText("moveInOut")}*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Standard price + {formatPrice(MOVE_IN_OUT_ADDON)}
                </p>
              </div>
              <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                {[
                  "Complete deep cleaning of entire property",
                  "Inside all cabinets, drawers, and appliances",
                  "Walls, shelving, top of cabinets",
                  "Move-in ready condition",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {mounted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    ) : (
                      <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                    )}
                    <span className="text-neutral-gray text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setSelectedServiceType("moveInOut");
                  setIsServiceModalOpen(true);
                }}
                className="mt-auto w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Airbnb / Short-Term Rental Turnover */}
            <div className="flex w-[82%] sm:w-[46%] shrink-0 snap-start flex-col md:w-auto bg-white rounded-2xl border-2 border-neutral-light p-5 md:p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Perfect for Landlords Badge */}
              <div className="absolute top-4 right-4 bg-primary-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                Perfect for Hosts
              </div>
              <div className="mb-3 md:mb-6">
                {mounted ? (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <HomeIcon className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-12 h-12 md:w-16 md:h-16" />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-neutral-dark mb-2">
                Airbnb / Short-Term Rental Turnover
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From {lowestPriceText("airbnb")}*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Optional add-ons: linens +{formatPrice(AIRBNB_ADDONS.linens)},
                  restock +{formatPrice(AIRBNB_ADDONS.supplyRestock)}
                </p>
              </div>
              <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                {[
                  "Turnover cleaning between guests",
                  "Fresh linens staged with optional linen service",
                  "Essentials restocked as an add-on",
                  "Ready for the next check-in",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {mounted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    ) : (
                      <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                    )}
                    <span className="text-neutral-gray text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setSelectedServiceType("airbnb");
                  setIsServiceModalOpen(true);
                }}
                className="mt-auto w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Guide Section */}
      <section id="pricing" className="pt-4 pb-10 md:pt-8 md:pb-20 lg:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-dark mb-2 md:mb-4">
              Transparent Pricing, No Surprises
            </h2>
            <p className="text-sm md:text-xl text-neutral-gray max-w-2xl mx-auto">
              Know exactly what to expect before you book. Final price based on
              home size and condition.
            </p>
          </div>

          {/* Pay After Service Badge */}
          <div className="flex justify-center mb-5 md:mb-8">
            <div className="bg-green-50 border-2 border-green-200 rounded-full px-4 md:px-6 py-2 flex items-center gap-2 text-center">
              <span className="text-xs md:text-sm font-semibold text-green-800">
                Pay After You See Results
              </span>
            </div>
          </div>

          {/* Pricing Table */}
          <div className="bg-white rounded-2xl border-2 border-neutral-light shadow-xl overflow-hidden mb-4 md:mb-8">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-blue text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">
                      Square Footage
                    </th>
                    <th className="px-6 py-4 text-center font-bold">
                      Standard Clean
                    </th>
                    <th className="px-6 py-4 text-center font-bold">
                      Deep Clean
                    </th>
                    <th className="px-6 py-4 text-center font-bold">
                      Move In/Out
                    </th>
                    <th className="px-6 py-4 text-center font-bold">
                      Airbnb Turnover
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-light">
                  {SQFT_TIERS.map((t) => (
                    <tr
                      key={t.id}
                      className={`hover:bg-secondary-light-blue/30 transition-colors${t.mostCommon ? " bg-primary-blue/5" : ""}`}
                    >
                      <td className="px-6 py-4 font-semibold text-neutral-dark">
                        {t.label}
                        {t.mostCommon && (
                          <>
                            {" "}
                            <span className="text-xs text-primary-blue">
                              (Mid-size)
                            </span>
                          </>
                        )}
                      </td>
                      {(["standard", "deep", "moveInOut", "airbnb"] as const).map((svc) => (
                        <td
                          key={svc}
                          className={`px-6 py-4 text-center font-bold text-primary-blue${t.mostCommon ? " text-lg" : ""}`}
                        >
                          {tierPriceText(t, svc)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phones: one service at a time */}
            <div className="md:hidden">
              <PricingTabs />
            </div>
          </div>

          {/* What moves the price */}
          <div className="bg-secondary-light-blue rounded-xl p-4 md:p-6">
            <h3 className="font-bold text-neutral-dark mb-2">
              What affects your final price?
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-gray md:columns-2">
              <li>Home condition and clutter level</li>
              <li>Number of bathrooms. {extraBathroomNote}</li>
              <li>Special requests (inside fridge, oven, etc.)</li>
              <li>Pet hair or heavy soiling</li>
              <li>Access and parking</li>
            </ul>
            <p className="mt-2 text-sm font-medium text-neutral-dark">
              {PRICE_PROMISE}
            </p>
            <p className="mt-2 text-sm text-neutral-gray">{CANCELLATION_NOTE}</p>
          </div>
        </div>
      </section>

      {/* Recurring Discount Section */}
      <section className="pt-6 pb-4 md:pt-12 md:pb-6 lg:pt-16 lg:pb-8 bg-secondary-light-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-white to-secondary-light-blue rounded-2xl p-4 md:p-8 lg:p-12 border-2 border-primary-blue/20 shadow-xl">
            <div className="flex items-start gap-4 mb-3 md:mb-6">
              {mounted ? (
                <div className="hidden md:flex w-16 h-16 bg-primary-blue rounded-xl items-center justify-center flex-shrink-0">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              ) : (
                <IconPlaceholder className="hidden md:block w-16 h-16 flex-shrink-0" />
              )}
              <div className="flex-1">
                <h2 className="text-xl md:text-3xl font-extrabold text-neutral-dark mb-2">
                  Save with Recurring Service
                </h2>
                <p className="text-sm md:text-lg text-neutral-gray md:mb-6">
                  Choose weekly, bi-weekly, or monthly cleaning and save {recurringDiscountText} on
                  every visit. Lock in consistent service and lower prices.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 md:gap-4 mb-3 md:mb-6">
              {[
                { plan: "Weekly", off: DISCOUNTS.weekly, note: "Best value for regular maintenance" },
                { plan: "Bi-Weekly", off: DISCOUNTS.biweekly, note: "Perfect balance of frequency and savings" },
                { plan: "Monthly", off: DISCOUNTS.monthly, note: "A regular refresh" },
              ].map((r) => (
                <div key={r.plan} className="bg-white rounded-xl p-2 md:p-4 border-2 border-neutral-light text-center">
                  <div className="text-xs md:text-sm text-neutral-gray mb-1">{r.plan}</div>
                  <div className="text-base md:text-2xl font-bold text-primary-blue">Save {r.off}%</div>
                  <div className="hidden md:block mt-1 text-xs text-neutral-gray">{r.note}</div>
                </div>
              ))}
            </div>

            <p className="text-xs md:text-sm text-neutral-gray pt-3 border-t border-neutral-light">
              One-time cleans are at standard rates. All recurring services include priority scheduling.{" "}
              <span className="font-semibold text-neutral-dark">{DISCOUNT_STACK_NOTE}</span>
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="pt-2 pb-10 md:pb-16 lg:pt-4 lg:pb-24 bg-secondary-light-blue"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-dark md:mb-4">
              How It Works
            </h2>
            <p className="hidden md:block text-xl text-neutral-gray">
              Get a spotless space in three simple steps
            </p>
          </div>

          {/* A tight list on phones, three cards from md up */}
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 lg:gap-12">
            {[
              { title: "Request Your Price", body: "Request online in about a minute, or call or text us. We confirm your price within 24 hours." },
              { title: "Get Matched", body: "We pair you with an independent local cleaner and confirm a time that works for you." },
              { title: "Enjoy Your Space", body: "Walk into a spotless home, and pay once you've seen the results." },
            ].map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-2xl bg-white p-4 shadow-lg md:block md:p-8 md:text-center">
                <span aria-hidden="true" className="text-2xl md:mb-4 md:block md:text-6xl font-extrabold text-primary-blue">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-neutral-dark md:mb-4 md:text-2xl">{step.title}</h3>
                  <p className="text-sm md:text-base text-neutral-gray leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-3 md:mt-8 rounded-2xl bg-white p-4 md:p-6 shadow-lg">
            <h3 className="mb-2 md:mb-4 font-bold text-neutral-dark md:text-xl lg:text-center">
              How matching works
            </h3>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-neutral-gray lg:grid lg:grid-cols-5 lg:gap-8 lg:space-y-0">
              {[
                VETTING_NOTE,
                "You get your cleaner's first name before the visit.",
                "Every job follows our written checklist for your service.",
                "Airbnb turnovers include before/after photos.",
                `You pay only after the clean, and the owners stay reachable at ${PHONE_DISPLAY}.`,
              ].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 md:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:items-center">
            <div className="space-y-4">
              {/* Badge */}
              <div className="flex items-center gap-2">
                {mounted ? (
                  <Heart className="w-5 h-5 text-primary-blue" />
                ) : (
                  <IconPlaceholder className="w-5 h-5" />
                )}
                <span className="text-sm font-semibold text-primary-blue uppercase tracking-wide">
                  About Us
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-dark leading-tight">
                Three Brothers. One Mission.
              </h2>

              <p className="text-base md:text-lg text-neutral-gray leading-relaxed">
                Lord Cleaners started at home. Our mother showed us what it means
                to care for a space, and for the people in it. We are three
                brothers with one promise: to help everyone who reaches out with
                good, caring service. We&apos;ll match you with care, stand behind
                every booking, and make sure you&apos;re genuinely taken care of. And if something isn&apos;t right, call
                us. We&apos;ll answer for it.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-neutral-light bg-secondary-light-blue p-5 md:p-8">
              <ul className="space-y-3 md:space-y-5">
                {[
                  "An appointment time agreed with you in advance",
                  "A written list of what each service includes",
                  "No additional charges without your approval",
                ].map((standard) => (
                  <li key={standard} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    <span className="text-sm md:text-base font-medium text-neutral-dark">{standard}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 md:mt-6 border-t border-neutral-light pt-4 text-sm font-semibold text-neutral-dark">
                Family-Owned &amp; Operated · Central Florida · Est. 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-10 md:py-20 lg:py-32 bg-secondary-light-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-dark md:mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqList />
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="final-cta" className="py-10 md:py-20 lg:py-32 bg-gradient-to-br from-primary-blue via-[#4E73E5] to-accent-cyan">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 md:mb-4">
            Ready for a spotless space?
          </h2>
          <p className="text-base md:text-xl text-white/90 mb-5 md:mb-8">
            {REQUEST_NOTE}
            <span className="mt-2 block text-base">
              {FOUNDING_OFFER_TEXT}
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="group flex items-center justify-center gap-2 bg-white text-primary-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all shadow-lg hover:shadow-xl"
            >
              {PRIMARY_CTA}
              {mounted ? (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              ) : (
                <IconPlaceholder className="w-5 h-5" />
              )}
            </button>
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 bg-transparent text-white px-8 py-4 rounded-full font-bold text-lg border-2 border-white/50 hover:border-white transition-all"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      </main>

      {/* Footer (bottom padding keeps it clear of the mobile action bar) */}
      <footer id="site-footer" className="bg-gray-900 text-gray-300 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 lg:gap-12 md:mb-12">
            {/* Column 1: Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                {mounted ? (
                  <Sparkles className="w-6 h-6 text-primary-blue" />
                ) : (
                  <IconPlaceholder className="w-6 h-6" />
                )}
                <h3 className="text-xl font-extrabold text-white">
                  Lord Cleaners
                </h3>
              </div>
              <p className="text-sm text-gray-400 md:mb-6 leading-relaxed">
                A family-owned service that matches you with independent local
                cleaners across Central Florida &amp; surrounding areas.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
                Quick Links
              </h4>
              <ul className="grid grid-cols-2 gap-2 md:block md:space-y-3">
                <li>
                  <a
                    href="#services"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="text-sm hover:text-primary-blue transition-colors text-left"
                  >
                    {PRIMARY_CTA}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
                Contact Us
              </h4>
              <ul className="space-y-2 md:space-y-4">
                <li className="flex items-start gap-3">
                  {mounted ? (
                    <Mail className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <a
                    href="mailto:lordkiqs@gmail.com"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    lordkiqs@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  {mounted ? (
                    <Phone className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <div>
                    <a
                      href={PHONE_HREF}
                      className="text-sm hover:text-primary-blue transition-colors"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    <p className="text-xs text-gray-400 mt-1">{AI_CALL_NOTE}</p>
                  </div>
                </li>
                <li id="service-areas" className="flex scroll-mt-24 items-start gap-3">
                  {mounted ? (
                    <MapPin className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">{SERVICE_AREA_LINE}</span>
                </li>
                <li className="flex items-start gap-3">
                  {mounted ? (
                    <Clock className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">Mon-Sat: 8AM - 6PM ET</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-5 md:mt-12">
            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 py-4 md:py-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-gray-400">
                    © 2026 LORDKIQS LLC d/b/a Lord Cleaners. All rights reserved.
                  </p>
                  <p className="text-xs text-gray-400 max-w-2xl">
                    {PRICE_PROMISE} All services are subject to our cancellation
                    policy and terms of service.
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <Link
                    href="/privacy"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <span className="text-gray-600">|</span>
                  <Link
                    href="/terms"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      {selectedServiceType && (
        <ServiceDetailModal
          isOpen={isServiceModalOpen}
          onClose={() => {
            setIsServiceModalOpen(false);
            setSelectedServiceType(null);
          }}
          serviceType={selectedServiceType}
          onGetQuote={(serviceType) => {
            // Map service type to QuoteModal format
            const serviceMap: Record<string, string> = {
              standard: "Standard Cleaning",
              deep: "Deep Cleaning",
              moveInOut: "Move In/Out Cleaning",
              airbnb: "Airbnb / Short-Term Rental Turnover",
            };
            setPreSelectedService(serviceMap[serviceType] || "");
            setIsQuoteModalOpen(true);
          }}
        />
      )}

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => {
          setIsQuoteModalOpen(false);
          setPreSelectedService("");
        }}
        preSelectedService={preSelectedService}
      />

      {/* Chatbot Widget */}
      <ChatbotWidget onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

    </div>
  );
}
