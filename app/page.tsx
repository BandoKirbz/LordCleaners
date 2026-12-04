"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QuoteModal from "./components/QuoteModal";
import ServiceDetailModal from "./components/ServiceDetailModal";
import ChatbotWidget from "./components/ChatbotWidget";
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
  Users,
  Leaf,
  Award,
  ChevronDown,
  Heart,
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Twitter,
  X,
  Menu,
  Globe,
  Recycle,
  Sprout,
  MessageCircle,
} from "lucide-react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [selectedServiceType, setSelectedServiceType] = useState<
    "standard" | "deep" | "moveInOut" | null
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

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-light">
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
                LORDCLEANERS
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#services"
                className="text-neutral-gray hover:text-neutral-dark transition-colors font-medium"
              >
                Services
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
              Book Now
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
            <div className="md:hidden border-t border-neutral-light bg-white animate-slideDown">
              <div className="px-4 py-4 space-y-1">
                <button
                  onClick={() => handleMobileNavClick("services")}
                  className="w-full text-left px-4 py-3 text-neutral-gray hover:text-neutral-dark hover:bg-secondary-light-blue rounded-lg transition-colors font-medium"
                >
                  Services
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
                  Book Now
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-light-blue via-white to-secondary-light-blue pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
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
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Availability Badges */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
                  </div>
                  <span className="text-sm font-medium text-neutral-gray">
                    Available in Your Area
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-3 py-1">
                  {mounted ? (
                    <Leaf className="w-3 h-3 text-green-600" />
                  ) : (
                    <IconPlaceholder className="w-3 h-3" />
                  )}
                  <span className="text-xs font-semibold">
                    100% Non-Toxic Products
                  </span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-neutral-dark">
                Your space,
                <br />
                <span className="text-primary-blue">spotless.</span>
                <br />
                Zero stress.
              </h1>

              {/* Subheadline */}
              <p className="text-xl text-neutral-gray leading-relaxed">
                Premium eco-friendly cleaning done right. All-natural, non-toxic
                products that deliver spotless results while protecting your
                family and the planet. Book online in 60 seconds.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 group/badge hover:scale-105 transition-transform">
                  <div className="p-1.5 rounded-lg bg-secondary-light-blue group-hover/badge:bg-primary-blue/10 transition-colors">
                    {mounted ? (
                      <Shield className="w-4 h-4 text-primary-blue group-hover/badge:scale-110 transition-transform" />
                    ) : (
                      <IconPlaceholder className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-dark">
                    Professional, Trained Cleaners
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
                    100% Satisfaction Guarantee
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
                    Same-Day Booking
                  </span>
                </div>
                <div className="flex items-center gap-2 group/badge hover:scale-105 transition-transform">
                  <div className="p-1.5 rounded-lg bg-green-50 group-hover/badge:bg-green-100 transition-colors">
                    {mounted ? (
                      <Leaf className="w-4 h-4 text-green-600 group-hover/badge:scale-110 transition-transform" />
                    ) : (
                      <IconPlaceholder className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-dark">
                    100% Eco-Friendly
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="group flex items-center justify-center gap-2 bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl"
                >
                  Book a Cleaning
                  {mounted ? (
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="flex items-center justify-center gap-2 bg-white text-neutral-dark px-8 py-4 rounded-full font-bold text-lg border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all"
                >
                  Get Free Quote
                </button>
              </div>

              {/* Fine Print */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-gray">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent-gold" />
                  From $115* • Recurring discounts available • No hidden fees
                  <br />
                  <span className="text-sm">
                    *Final price based on home size and condition
                  </span>
                </span>
                <span>•</span>
                <span>No hidden fees</span>
                <span>•</span>
                <span className="text-primary-blue font-semibold">
                  15% off your first clean
                </span>
              </div>
            </div>

            {/* Right Column */}
            <div className="relative">
              {/* Hero Image with Cleaning Photo */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl group">
                {/* Actual cleaning image */}
                <Image
                  src="/pro_cleaners.jpg"
                  alt="Professional cleaning team at work"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Gradient overlay for better text readability and brand color */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/30 via-primary-blue/10 to-transparent"></div>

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

                {/* Bottom text overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent p-6">
                  <div className="flex items-center gap-2">
                    {mounted && <Sparkles className="w-5 h-5 text-white" />}
                  </div>
                </div>
              </div>

              {/* Grand Opening Special Card */}
              <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-xl p-4 flex flex-col gap-2 min-w-[180px] border-2 border-primary-blue/20 hover:border-primary-blue/40 transition-all hover:scale-105">
                <div className="flex items-center gap-2">
                  <span
                    className="text-lg animate-bounce"
                    style={{ animationDuration: "2s" }}
                  >
                    🎉
                  </span>
                  <span className="text-sm font-bold text-neutral-dark">
                    Grand Opening
                  </span>
                </div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-primary-blue to-accent-cyan bg-clip-text text-transparent">
                  15% OFF
                </div>
                <div className="text-xs text-neutral-gray flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent-gold" />
                  First Clean Only
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-gold/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent-cyan/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-neutral-dark mb-4">
              Our Services
            </h2>
            <p className="text-xl text-neutral-gray">
              Professional cleaning tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Airbnb / Short-Term Rental Turnover - Cheapest */}
            <div className="bg-white rounded-2xl border-2 border-neutral-light p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Perfect for Landlords Badge */}
              <div className="absolute top-4 right-4 bg-primary-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                Perfect for Landlords
              </div>
              <div className="mb-6">
                {mounted ? (
                  <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <HomeIcon className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                Airbnb / Short-Term Rental Turnover
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From $85*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Empty property, all-inclusive
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "All surfaces detailed and sanitized",
                  "Ready for new occupants",
                  "Stress-free turnover experience",
                  "✓ Chemical-free cleaning, ready for move-in",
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
                className="w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Standard Cleaning */}
            <div className="bg-white rounded-2xl border-2 border-neutral-light p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Most Popular Badge */}
              <div className="absolute top-4 right-4 bg-accent-gold text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Award className="w-3 h-3" />
                Most Popular
              </div>
              <div className="mb-6">
                {mounted ? (
                  <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Sparkles className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                Standard Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From $115*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Based on square footage
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "Dusting and vacuuming all rooms",
                  "Kitchen and bathroom cleaning",
                  "Trash removal and surface wiping",
                  "Perfect for regular maintenance",
                  "✓ 100% eco-friendly products used throughout",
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
                className="w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Deep Cleaning */}
            <div className="bg-white rounded-2xl border-2 border-neutral-light p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Best Value Badge */}
              <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Best Value for First Clean
              </div>
              <div className="mb-6">
                {mounted ? (
                  <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Zap className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                Deep Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From $235*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Standard price + $120
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "Everything in standard cleaning",
                  "Baseboards, cabinet fronts, door frames",
                  "Blinds and detailed fixtures",
                  "Ideal for seasonal refresh",
                  "✓ All-natural products, even for tough jobs",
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
                className="w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>

            {/* Move In/Out Cleaning - Most Expensive */}
            <div className="bg-white rounded-2xl border-2 border-neutral-light p-8 hover:border-primary-blue/40 hover:shadow-xl transition-all group relative">
              {/* Perfect for Movers Badge */}
              <div className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Moving Day Ready
              </div>
              <div className="mb-6">
                {mounted ? (
                  <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 transition-colors">
                    <Calendar className="w-8 h-8 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-2">
                Move In/Out Cleaning
              </h3>
              <div className="mb-4">
                <p className="text-2xl font-extrabold text-primary-blue">
                  From $255*
                </p>
                <p className="text-sm text-neutral-gray mt-1">
                  *Standard price + $140
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "Complete deep cleaning of entire property",
                  "Inside all cabinets, drawers, and appliances",
                  "Walls, shelving, top of cabinets",
                  "✓ Move-in ready, spotless condition",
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
                className="w-full py-3 px-6 rounded-full border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all font-semibold"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="text-center">
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:gap-3 transition-all"
            >
              View All Services
              {mounted && <ArrowRight className="w-5 h-5" />}
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Guide Section */}
      <section id="pricing" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-neutral-dark mb-4">
              Transparent Pricing, No Surprises
            </h2>
            <p className="text-xl text-neutral-gray max-w-2xl mx-auto">
              Know exactly what to expect before you book. Final price based on
              home size and condition.
            </p>
          </div>

          {/* Pay After Service Badge */}
          <div className="flex justify-center mb-8">
            <div className="bg-green-50 border-2 border-green-200 rounded-full px-6 py-2 flex items-center gap-2">
              {mounted && <CheckCircle2 className="w-5 h-5 text-green-600" />}
              <span className="text-sm font-semibold text-green-800">
                💰 Pay After You See Results
              </span>
            </div>
          </div>

          {/* Pricing Table */}
          <div className="bg-white rounded-2xl border-2 border-neutral-light shadow-xl overflow-hidden mb-8">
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
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      0 to 750 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $115
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $235
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $255
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $85
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      751 to 1,000 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $135
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $255
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $275
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $105
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors bg-primary-blue/5">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      1,001 to 1,500 sq ft{" "}
                      <span className="text-xs text-primary-blue">
                        (Most Common)
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue text-lg">
                      $155-175
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue text-lg">
                      $275-295
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue text-lg">
                      $295-315
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue text-lg">
                      $130
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      1,501 to 2,000 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $200
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $320
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $340
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $160
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      2,001 to 2,500 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $240
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $360
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $380
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $185
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      2,501 to 3,000 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $280
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $400
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $420
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      $215
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-light-blue/30 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-dark">
                      Over 3,000 sq ft
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      Custom Quote
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      Custom Quote
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      Custom Quote
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary-blue">
                      Custom Quote
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Accordion */}
            <div className="md:hidden">
              {[
                {
                  sqft: "0 to 750 sq ft",
                  standard: "$115",
                  deep: "$235",
                  moveInOut: "$255",
                  airbnb: "$85",
                },
                {
                  sqft: "751 to 1,000 sq ft",
                  standard: "$135",
                  deep: "$255",
                  moveInOut: "$275",
                  airbnb: "$105",
                },
                {
                  sqft: "1,001 to 1,500 sq ft",
                  standard: "$155-175",
                  deep: "$275-295",
                  moveInOut: "$295-315",
                  airbnb: "$130",
                },
                {
                  sqft: "1,501 to 2,000 sq ft",
                  standard: "$200",
                  deep: "$320",
                  moveInOut: "$340",
                  airbnb: "$160",
                },
                {
                  sqft: "2,001 to 2,500 sq ft",
                  standard: "$240",
                  deep: "$360",
                  moveInOut: "$380",
                  airbnb: "$185",
                },
                {
                  sqft: "2,501 to 3,000 sq ft",
                  standard: "$280",
                  deep: "$400",
                  moveInOut: "$420",
                  airbnb: "$215",
                },
                {
                  sqft: "Over 3,000 sq ft",
                  standard: "Custom Quote",
                  deep: "Custom Quote",
                  moveInOut: "Custom Quote",
                  airbnb: "Custom Quote",
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="border-b border-neutral-light last:border-b-0"
                >
                  <div className="p-4">
                    <div className="font-semibold text-neutral-dark mb-3">
                      {row.sqft}
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="text-xs text-neutral-gray">
                          Standard
                        </div>
                        <div className="font-bold text-primary-blue">
                          {row.standard}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-neutral-gray">Deep</div>
                        <div className="font-bold text-primary-blue">
                          {row.deep}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-neutral-gray">
                          Move In/Out
                        </div>
                        <div className="font-bold text-primary-blue">
                          {row.moveInOut}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-neutral-gray">Airbnb</div>
                        <div className="font-bold text-primary-blue">
                          {row.airbnb}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notes */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-secondary-light-blue rounded-xl p-6">
              <h3 className="font-bold text-neutral-dark mb-3 flex items-center gap-2">
                {mounted && <Shield className="w-5 h-5 text-primary-blue" />}
                What affects your final price?
              </h3>
              <ul className="space-y-2 text-sm text-neutral-gray">
                <li className="flex items-start gap-2">
                  {mounted && (
                    <CheckCircle2 className="w-4 h-4 text-primary-blue mt-0.5 flex-shrink-0" />
                  )}
                  <span>Home condition and clutter level</span>
                </li>
                <li className="flex items-start gap-2">
                  {mounted && (
                    <CheckCircle2 className="w-4 h-4 text-primary-blue mt-0.5 flex-shrink-0" />
                  )}
                  <span>Number of bathrooms</span>
                </li>
                <li className="flex items-start gap-2">
                  {mounted && (
                    <CheckCircle2 className="w-4 h-4 text-primary-blue mt-0.5 flex-shrink-0" />
                  )}
                  <span>Special requests (inside fridge, oven, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  {mounted && (
                    <CheckCircle2 className="w-4 h-4 text-primary-blue mt-0.5 flex-shrink-0" />
                  )}
                  <span>Pet hair or heavy soiling</span>
                </li>
                <li className="flex items-start gap-2">
                  {mounted && (
                    <CheckCircle2 className="w-4 h-4 text-primary-blue mt-0.5 flex-shrink-0" />
                  )}
                  <span>Access and parking</span>
                </li>
              </ul>
            </div>

            <div className="bg-secondary-light-blue rounded-xl p-6">
              <h3 className="font-bold text-neutral-dark mb-3 flex items-center gap-2">
                {mounted && <Clock className="w-5 h-5 text-primary-blue" />}
                How pricing works:
              </h3>
              <ol className="space-y-2 text-sm text-neutral-gray list-decimal list-inside">
                <li>Request free quote with your details</li>
                <li>We provide exact price within 24 hours</li>
                <li>No hidden fees—price we quote is what you pay</li>
                <li>
                  100% satisfaction guarantee—contact us within 24 hours if
                  needed
                </li>
              </ol>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 text-center">
              {mounted && (
                <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
              )}
              <div className="font-bold text-neutral-dark mb-1">
                100% Satisfaction Guarantee
              </div>
              <div className="text-xs text-neutral-gray">
                Not completely satisfied? Contact us within 24 hours and we'll
                return to re-clean any areas of concern at no charge.
              </div>
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 text-center">
              {mounted && (
                <Shield className="w-8 h-8 text-primary-blue mx-auto mb-2" />
              )}
              <div className="font-bold text-neutral-dark mb-1">
                No Hidden Fees
              </div>
              <div className="text-xs text-neutral-gray">
                The price we quote is the price you pay
              </div>
            </div>
            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4 text-center">
              {mounted && (
                <CheckCircle2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              )}
              <div className="font-bold text-neutral-dark mb-1">
                Pay After Service
              </div>
              <div className="text-xs text-neutral-gray">
                No payment until you're satisfied
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              Get Exact Quote
              {mounted && <ArrowRight className="w-5 h-5" />}
            </button>
            <a
              href="#services"
              className="border-2 border-primary-blue text-primary-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue hover:text-white transition-all flex items-center gap-2"
            >
              See What's Included
              {mounted && <ArrowRight className="w-5 h-5" />}
            </a>
          </div>
        </div>
      </section>

      {/* Recurring Discount Section */}
      <section className="py-20 lg:py-32 bg-secondary-light-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-white to-secondary-light-blue rounded-2xl p-8 lg:p-12 border-2 border-primary-blue/20 shadow-xl">
            <div className="flex items-start gap-4 mb-6">
              {mounted ? (
                <div className="w-16 h-16 bg-primary-blue rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              ) : (
                <IconPlaceholder className="w-16 h-16 flex-shrink-0" />
              )}
              <div className="flex-1">
                <h2 className="text-3xl font-extrabold text-neutral-dark mb-2">
                  Save with Recurring Service
                </h2>
                <p className="text-lg text-neutral-gray mb-6">
                  Book weekly, bi-weekly, or monthly cleaning and save 15-20% on
                  every visit. Lock in consistent service and lower prices.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 border-2 border-neutral-light">
                <div className="text-sm text-neutral-gray mb-1">One-Time</div>
                <div className="text-2xl font-bold text-neutral-dark mb-1">
                  Standard Rates
                </div>
                <div className="text-xs text-neutral-gray">Pay as you go</div>
              </div>
              <div className="bg-white rounded-xl p-4 border-2 border-neutral-light">
                <div className="text-sm text-neutral-gray mb-1">Weekly</div>
                <div className="text-2xl font-bold text-primary-blue mb-1">
                  Save 20%
                </div>
                <div className="text-xs text-neutral-gray">
                  Best value for regular maintenance
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 border-2 border-neutral-light">
                <div className="text-sm text-neutral-gray mb-1">Bi-Weekly</div>
                <div className="text-2xl font-bold text-neutral-dark mb-1">
                  Save 18%
                </div>
                <div className="text-xs text-neutral-gray">
                  Perfect balance of frequency and savings
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-neutral-light">
              <div className="text-sm text-neutral-gray">
                <span className="font-semibold text-neutral-dark">
                  Monthly:
                </span>{" "}
                Save 15% • All recurring services include priority scheduling
              </div>
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="flex items-center gap-2 bg-primary-blue text-white px-6 py-3 rounded-full font-bold hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Ask About Recurring Discounts
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-20 lg:py-32 bg-secondary-light-blue"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-neutral-dark mb-4">
              How It Works
            </h2>
            <p className="text-xl text-neutral-gray">
              Get a spotless space in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-20 left-1/4 right-1/4 h-0.5 bg-primary-blue/20"></div>

            {/* Step 1 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-block text-6xl font-extrabold text-primary-blue mb-4">
                  01
                </div>
                <div className="flex justify-center">
                  {mounted ? (
                    <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-16 h-16" />
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                Book Online
              </h3>
              <p className="text-neutral-gray leading-relaxed">
                Choose your service and schedule in 60 seconds. No phone calls,
                no hassle - just a few clicks and you're done.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-block text-6xl font-extrabold text-primary-blue mb-4">
                  02
                </div>
                <div className="flex justify-center">
                  {mounted ? (
                    <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <Users className="w-8 h-8 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-16 h-16" />
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                We Clean
              </h3>
              <p className="text-neutral-gray leading-relaxed">
                Our background-checked professionals arrive on time with all
                supplies. Sit back while we work our magic.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-block text-6xl font-extrabold text-primary-blue mb-4">
                  03
                </div>
                <div className="flex justify-center">
                  {mounted ? (
                    <div className="w-16 h-16 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-16 h-16" />
                  )}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                Enjoy Your Space
              </h3>
              <p className="text-neutral-gray leading-relaxed">
                Walk into a spotless home. Not completely satisfied? Contact us
                within 24 hours and we'll return to make it right—free of
                charge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Eco-Friendly Promise Section */}
      <section className="py-20 lg:py-32 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-6">
              {/* Badge */}
              <div className="flex items-center gap-2">
                {mounted ? (
                  <Leaf className="w-5 h-5 text-green-600" />
                ) : (
                  <IconPlaceholder className="w-5 h-5" />
                )}
                <span className="text-sm font-semibold text-green-800 bg-green-100 px-3 py-1 rounded-full uppercase tracking-wide">
                  Our Eco-Friendly Promise
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl lg:text-5xl font-extrabold text-neutral-dark leading-tight">
                Premium Clean, Zero Compromise
              </h2>

              {/* Subheading */}
              <p className="text-2xl font-bold text-green-700">
                Powerful Results. Planet-Friendly Approach.
              </p>

              {/* Body Text */}
              <div className="space-y-4 text-neutral-gray leading-relaxed">
                <p>
                  At LordCleaners, we believe you shouldn't have to choose
                  between a spotless home and a healthy planet. That's why we've
                  committed to using only premium, eco-conscious cleaning
                  solutions.
                </p>

                <div>
                  <h3 className="font-bold text-neutral-dark mb-2">
                    Our Products:
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>100% biodegradable formulations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>All-natural, plant-based ingredients</span>
                    </li>
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>Zero harsh chemicals or toxic fumes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>Non-toxic and safe for children and pets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>EPA Safer Choice certified</span>
                    </li>
                    <li className="flex items-start gap-2">
                      {mounted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                      )}
                      <span>Cruelty-free and ethically sourced</span>
                    </li>
                  </ul>
                </div>

                <p>
                  <strong className="text-neutral-dark">
                    What This Means for You:
                  </strong>{" "}
                  You get the same powerful, spotless results without exposing
                  your family to harmful chemicals. No toxic residue on
                  surfaces. No harsh fumes lingering after we leave. Just a
                  beautifully clean, healthy home.
                </p>

                <p>
                  It's premium cleaning the way it should be—effective, safe,
                  and environmentally responsible.
                </p>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="group flex items-center gap-2 bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl"
              >
                Get Free Quote
                {mounted ? (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                ) : (
                  <IconPlaceholder className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Right Column - Icon Grid */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {/* Icon Card 1: 100% Natural */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">100% Natural</h4>
              </div>

              {/* Icon Card 2: Biodegradable */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Droplets className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">Biodegradable</h4>
              </div>

              {/* Icon Card 3: Family Safe */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">Family Safe</h4>
              </div>

              {/* Icon Card 4: Non-Toxic */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">Non-Toxic</h4>
              </div>

              {/* Icon Card 5: Plant-Based */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Sprout className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">Plant-Based</h4>
              </div>

              {/* Icon Card 6: Pet Friendly */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                {mounted ? (
                  <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-16 h-16 mx-auto mb-4" />
                )}
                <h4 className="font-bold text-neutral-dark">Pet Friendly</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-neutral-dark mb-4">
              Why Choose LordCleaners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Kissimmee's Trusted Cleaners */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                    <MapPin className="w-7 h-7 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Kissimmee's Trusted Cleaners
              </h3>
              <p className="text-sm text-neutral-gray">
                Proudly serving Kissimmee, FL and surrounding areas with
                professional, reliable cleaning services tailored to Florida
                homes.
              </p>
            </div>

            {/* Fully Insured */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                    <Shield className="w-7 h-7 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Fully Insured
              </h3>
              <p className="text-sm text-neutral-gray">
                Complete peace of mind with comprehensive liability coverage
              </p>
            </div>

            {/* Premium Eco-Friendly Products */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center">
                    <Leaf className="w-7 h-7 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Premium Eco-Friendly Products
              </h3>
              <p className="text-sm text-neutral-gray">
                We exclusively use all-natural, non-toxic, 100% biodegradable
                cleaning products. Safe for your family, pets, and the planet.
              </p>
            </div>

            {/* Premium Service Standards */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Premium Service, Every Time
              </h3>
              <p className="text-sm text-neutral-gray">
                Professional-grade equipment, meticulous attention to detail,
                and cleaners who take pride in their work. We deliver
                excellence.
              </p>
            </div>

            {/* Health-Conscious Cleaning */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center">
                    <Heart className="w-7 h-7 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Health-Conscious Cleaning
              </h3>
              <p className="text-sm text-neutral-gray">
                No toxic fumes, no harsh chemicals, no respiratory irritants.
                You can breathe easy the moment we're done—literally.
              </p>
            </div>

            {/* Environmentally Responsible */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center">
                    <Globe className="w-7 h-7 text-green-600" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Eco-Conscious Cleanliness
              </h3>
              <p className="text-sm text-neutral-gray">
                100% biodegradable products that break down naturally without
                harming waterways or ecosystems. Clean homes, clean planet.
              </p>
            </div>

            {/* Flexible Scheduling */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                    <Clock className="w-7 h-7 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                Flexible Scheduling
              </h3>
              <p className="text-sm text-neutral-gray">
                Book same-day or schedule weeks ahead - we work around your life
              </p>
            </div>

            {/* Satisfaction Guaranteed */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {mounted ? (
                  <div className="w-14 h-14 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-14 h-14" />
                )}
              </div>
              <h3 className="text-lg font-bold text-neutral-dark mb-2">
                100% Satisfaction Guarantee
              </h3>
              <p className="text-sm text-neutral-gray">
                Not completely satisfied? Contact us within 24 hours and we'll
                return to re-clean any areas of concern at no charge. Your
                happiness is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 bg-secondary-light-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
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
            <h2 className="text-4xl lg:text-5xl font-extrabold text-neutral-dark leading-tight">
              Founded on Family & Service
            </h2>

            {/* Subheading */}
            <p className="text-2xl font-bold text-primary-blue">
              Three Brothers. One Mission.
            </p>

            {/* Body Copy */}
            <div className="space-y-4 text-neutral-gray leading-relaxed">
              <p>
                LordCleaners was born from a simple belief: everyone deserves a
                clean, peaceful space to call home.
              </p>
              <p>
                Founded by three brothers in Kissimmee, Florida, we saw an
                opportunity to do things differently. We watched too many people
                struggle with inconsistent service, missed appointments, and
                cleaners who treated their work as just another job.
              </p>
              <p>
                We started LordCleaners because we genuinely care. For us,
                cleaning isn't just about scrubbing floors—it's about creating
                environments where families can thrive, where stress melts away,
                and where you can truly relax in your own space.
              </p>
              <p>
                As we serve Kissimmee, FL and surrounding areas, our commitment
                remains the same: show up on time, deliver exceptional results,
                and treat every home like it's our own. We're not perfect, but
                we promise to always put your satisfaction first.
              </p>
              <p>
                This is more than a business to us. It's about serving others
                and filling the gaps where the industry falls short—one spotless
                home at a time.
              </p>
            </div>

            {/* Stats/Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="flex items-center gap-3 bg-white/60 rounded-xl p-4">
                {mounted ? (
                  <div className="w-10 h-10 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-10 h-10 flex-shrink-0" />
                )}
                <div>
                  <div className="text-sm font-semibold text-neutral-dark">
                    Family-Owned & Operated
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/60 rounded-xl p-4">
                {mounted ? (
                  <div className="w-10 h-10 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-10 h-10 flex-shrink-0" />
                )}
                <div>
                  <div className="text-sm font-semibold text-neutral-dark">
                    Kissimmee, FL & Surrounding Areas
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/60 rounded-xl p-4">
                {mounted ? (
                  <div className="w-10 h-10 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-primary-blue" />
                  </div>
                ) : (
                  <IconPlaceholder className="w-10 h-10 flex-shrink-0" />
                )}
                <div>
                  <div className="text-sm font-semibold text-neutral-dark">
                    EST 2025
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What Sets Us Apart Callout Box */}
          <div className="mt-16 lg:mt-20 bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <h3 className="text-2xl lg:text-3xl font-extrabold text-neutral-dark mb-8 text-center">
              What Sets Us Apart
            </h3>
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-3">
                  {mounted ? (
                    <div className="w-12 h-12 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-12 h-12" />
                  )}
                </div>
                <h4 className="text-lg font-bold text-neutral-dark mb-2">
                  Consistency You Can Count On
                </h4>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  We show up when we say we will, every single time
                </p>
              </div>
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-3">
                  {mounted ? (
                    <div className="w-12 h-12 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-12 h-12" />
                  )}
                </div>
                <h4 className="text-lg font-bold text-neutral-dark mb-2">
                  Service from the Heart
                </h4>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  Your satisfaction isn't a metric—it's personal to us
                </p>
              </div>
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-3">
                  {mounted ? (
                    <div className="w-12 h-12 bg-secondary-light-blue rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary-blue" />
                    </div>
                  ) : (
                    <IconPlaceholder className="w-12 h-12" />
                  )}
                </div>
                <h4 className="text-lg font-bold text-neutral-dark mb-2">
                  Always Improving
                </h4>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  New business means we're hungry to earn your trust and exceed
                  expectations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-32 bg-secondary-light-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-neutral-dark mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "How much does cleaning cost?",
                answer:
                  "Our standard cleaning starts at $115 for homes up to 1,000 sqft. Prices vary based on square footage, number of bedrooms, and bathrooms. For example: 1,000-1,500 sqft is $140, 1,500-2,000 sqft is $170, and 2,000-2,500 sqft is $195. Additional bedrooms are $40 each, and extra bathrooms are $25 each. Request a free quote for an exact price based on your specific needs.",
              },
              {
                question: "Do I need to provide cleaning supplies?",
                answer:
                  "No! We bring all professional-grade equipment and eco-friendly supplies. You don't need to provide anything.",
              },
              {
                question: "How long does a cleaning take?",
                answer:
                  "Standard cleaning typically takes 2-3 hours for an average home. Deep cleaning may take 4-6 hours depending on size and condition.",
              },
              {
                question: "What if I'm not satisfied with the cleaning?",
                answer:
                  "We're committed to your complete satisfaction! If you're not happy with any aspect of our cleaning, contact us within 24 hours and we'll return to re-clean any areas of concern at no additional charge. We want every home to be spotless, and we appreciate the opportunity to make things right.",
              },
              {
                question: "Are your cleaners background-checked?",
                answer:
                  "Absolutely. Every team member undergoes thorough background checks and is fully trained in our cleaning protocols.",
              },
              {
                question: "Can I schedule recurring cleanings?",
                answer:
                  "Yes! We offer weekly, bi-weekly, and monthly recurring services with discounts up to 20%. Book weekly service and save 20%, bi-weekly saves 18%, and monthly saves 15%. You can manage your schedule anytime.",
              },
              {
                question: "What areas do you serve?",
                answer:
                  "We proudly serve Kissimmee, FL and surrounding areas. Enter your zip code during booking to confirm we service your area.",
              },
              {
                question: "What cleaning products do you use?",
                answer:
                  "We use exclusively premium, eco-friendly cleaning products. All of our products are 100% biodegradable, plant-based, non-toxic, and free from harsh chemicals. They're safe for your family, pets, and the environment while delivering powerful, spotless results. We believe you shouldn't have to compromise between a clean home and a healthy home.",
              },
              {
                question: "Are your products safe for pets and children?",
                answer:
                  "Absolutely! Our all-natural, non-toxic products are completely safe for children and pets. Unlike harsh chemical cleaners, our eco-friendly solutions have no toxic fumes or residue. Your family can safely use all surfaces immediately after we're done cleaning.",
              },
              {
                question:
                  "Do eco-friendly products clean as well as regular cleaners?",
                answer:
                  "Yes! Our premium biodegradable products deliver the same spotless, powerful results as harsh chemical cleaners—just without the toxins. We've carefully selected professional-grade, plant-based solutions that are tough on dirt but gentle on your home and health.",
              },
              {
                question: "Do I need to leave the house after you clean?",
                answer:
                  "No! One of the best benefits of our eco-friendly approach is that you don't need to vacate during or after cleaning. There are no harsh fumes or toxic residue—just fresh, clean air and spotless surfaces you can use immediately.",
              },
              {
                question: "What is your cancellation policy?",
                answer:
                  "We understand plans change! If you need to cancel or reschedule your appointment, we kindly ask for 48 hours advance notice. Cancellations made with less than 48 hours notice will incur a $40 fee. Same-day cancellations will be charged the full $40 fee. To avoid fees, please contact us as soon as you know you need to reschedule - we're always happy to find a new time that works for you!",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-secondary-light-blue/50 transition-colors"
                >
                  <span className="font-semibold text-neutral-dark pr-4">
                    {faq.question}
                  </span>
                  {mounted ? (
                    <ChevronDown
                      className={`w-5 h-5 text-primary-blue flex-shrink-0 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-neutral-gray">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary-blue via-[#4E73E5] to-accent-cyan">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Ready for a spotless space?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your first clean and get 15% off • Recurring service discounts
            available
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="group flex items-center justify-center gap-2 bg-white text-primary-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all shadow-lg hover:shadow-xl"
            >
              Book Now
              {mounted ? (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              ) : (
                <IconPlaceholder className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-transparent text-white px-8 py-4 rounded-full font-bold text-lg border-2 border-white/50 hover:border-white transition-all"
            >
              Get Free Quote
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              {mounted ? (
                <Shield className="w-4 h-4" />
              ) : (
                <IconPlaceholder className="w-4 h-4" />
              )}
              <span>Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              {mounted ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <IconPlaceholder className="w-4 h-4" />
              )}
              <span>100% Satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              {mounted ? (
                <Clock className="w-4 h-4" />
              ) : (
                <IconPlaceholder className="w-4 h-4" />
              )}
              <span>Same-Day Booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
            {/* Column 1: Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                {mounted ? (
                  <Sparkles className="w-6 h-6 text-primary-blue" />
                ) : (
                  <IconPlaceholder className="w-6 h-6" />
                )}
                <h3 className="text-xl font-extrabold text-white">
                  LORDCLEANERS
                </h3>
              </div>
              <p className="text-sm text-gray-400 mb-2 font-medium">
                Modern cleaning done right.
              </p>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                Professional cleaning services with premium eco-friendly
                products. We use 100% biodegradable, non-toxic solutions that
                bring peace and comfort to your home while protecting your
                family and the planet. Family-owned, serving Kissimmee, FL and
                surrounding areas.
              </p>
              {/* Social Media Icons */}
              <div className="flex gap-4">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-blue rounded-full flex items-center justify-center transition-colors"
                >
                  {mounted ? (
                    <Facebook className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5" />
                  )}
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-blue rounded-full flex items-center justify-center transition-colors"
                >
                  {mounted ? (
                    <Instagram className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5" />
                  )}
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-blue rounded-full flex items-center justify-center transition-colors"
                >
                  {mounted ? (
                    <Twitter className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5" />
                  )}
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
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
                    Get Free Quote
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
                Contact Us
              </h4>
              <ul className="space-y-4">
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
                  <a
                    href="tel:+1407-536-7428"
                    className="text-sm hover:text-primary-blue transition-colors"
                  >
                    (407) 536-7428
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  {mounted ? (
                    <MapPin className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">
                    Kissimmee, FL & Surrounding Areas
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  {mounted ? (
                    <Clock className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                  ) : (
                    <IconPlaceholder className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm">Mon-Sat: 8AM - 6PM EST</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-gray-400">
                    © 2026 LORDKIQS LLC d/b/a Lord Cleaners. All rights reserved.
                  </p>
                  <p className="text-xs text-gray-500 max-w-2xl">
                    All services subject to our cancellation policy and terms of
                    service. Estimates provided sight-unseen are based on
                    information provided and may be adjusted upon arrival if
                    home condition differs significantly from description.
                    Additional charges require customer approval before
                    proceeding.
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <a
                    href="#privacy"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <span className="text-gray-600">|</span>
                  <a
                    href="#terms"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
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

      {/* Mobile Sticky Call Button */}
      <a
        href="tel:+1407-536-7428"
        className="fixed bottom-4 right-4 md:hidden z-40 bg-primary-blue text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:bg-primary-blue-hover transition-all flex items-center gap-2 animate-pulse"
        aria-label="Call Now"
      >
        {mounted && <Phone className="w-5 h-5" />}
        Call Now
      </a>
    </div>
  );
}
