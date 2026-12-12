"use client";

import { useEffect, useRef } from "react";
import {
  X,
  Sparkles,
  Zap,
  Home as HomeIcon,
  CheckCircle2,
  ArrowRight,
  Leaf,
  Award,
} from "lucide-react";
import {
  AIRBNB_ADDONS,
  DEEP_ADDON,
  EXTRA_BATHROOM,
  MOVE_IN_OUT_ADDON,
  OTHER_FEES,
  SERVICE_NAMES,
  SQFT_TIERS,
  formatPrice,
  lowestPrice,
  tierPriceText,
  type ServiceId,
} from "@/lib/pricing";

const guide = (service: ServiceId) =>
  SQFT_TIERS.map((t) => ({ size: t.label, price: tierPriceText(t, service) }));

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType: "standard" | "deep" | "moveInOut" | "airbnb";
  onGetQuote?: (serviceType: string) => void;
}

const ServiceDetailModal = ({
  isOpen,
  onClose,
  serviceType,
  onGetQuote,
}: ServiceDetailModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    } else {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleGetQuote = () => {
    onClose();
    if (onGetQuote) {
      // Small delay to allow modal close animation
      setTimeout(() => {
        onGetQuote(serviceType);
      }, 200);
    }
  };

  const handleViewAllServices = () => {
    onClose();
    setTimeout(() => {
      const servicesSection = document.getElementById("services");
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  };

  if (!isOpen) return null;

  // Service configuration
  const baseConfig = {
    standard: {
      name: "Standard Cleaning",
      price: formatPrice(lowestPrice("standard")),
      tagline: "Perfect for regular maintenance",
      pricingGuide: guide("standard"),
      pricingNote: `Add ${formatPrice(EXTRA_BATHROOM.fee)} per bathroom beyond ${EXTRA_BATHROOM.includedBathrooms} • Prices based on square footage`,
      icon: Sparkles,
      color: "text-primary-blue",
      bgColor: "bg-secondary-light-blue",
      whatIncluded: [
        {
          category: "All Rooms",
          items: [
            "Dusting all surfaces, furniture, and decor",
            "Vacuum carpets and rugs thoroughly",
            "Mop hard floors and baseboards",
          ],
        },
        {
          category: "Kitchen",
          items: [
            "Clean countertops, sinks, and exterior appliances",
            "Wipe down cabinet fronts and handles",
            "Clean stovetop and microwave exterior",
          ],
        },
        {
          category: "Bathrooms",
          items: [
            "Scrub and disinfect toilets, tubs, and showers",
            "Clean sinks, counters, and mirrors",
            "Wipe down fixtures and chrome",
          ],
        },
        {
          category: "General",
          items: [
            "Empty all trash bins and replace liners",
            "Light switch and door handle sanitization",
            "Straighten and organize visible areas",
          ],
        },
      ],
      process: [
        {
          step: "1",
          title: "Walk-Through",
          description:
            "Our cleaner assesses your space and confirms priorities",
        },
        {
          step: "2",
          title: "Top-to-Bottom Clean",
          description: "We work systematically through each room",
        },
        {
          step: "3",
          title: "Quality Check",
          description: "Final inspection to ensure nothing is missed",
        },
        {
          step: "4",
          title: "Your Approval",
          description:
            "You inspect and we address any concerns immediately",
        },
      ],
      perfectFor: [
        {
          icon: "👔",
          title: "Busy Professionals",
          description: "Maintaining a clean home without the time",
        },
        {
          icon: "👨‍👩‍👧‍👦",
          title: "Families",
          description: "Regular weekly or bi-weekly service",
        },
        {
          icon: "✨",
          title: "Consistent Care",
          description: "Reliable cleaning you can count on",
        },
        {
          icon: "🏠",
          title: "Routine Maintenance",
          description: "Homes in good condition needing regular upkeep",
        },
      ],
    },
    deep: {
      name: "Deep Cleaning",
      price: formatPrice(lowestPrice("deep")),
      tagline: "Ideal for seasonal refresh",
      pricingGuide: guide("deep"),
      pricingNote: `Standard price + ${formatPrice(DEEP_ADDON)} • Add ${formatPrice(OTHER_FEES.heavyCondition)} for heavy conditions • Add ${formatPrice(OTHER_FEES.oven)} for oven • Add ${formatPrice(OTHER_FEES.fridge)} for fridge • Add ${formatPrice(OTHER_FEES.deepLinenChange)} for sheet/linen change`,
      icon: Zap,
      color: "text-primary-blue",
      bgColor: "bg-secondary-light-blue",
      whatIncluded: [
        {
          category: "Everything in Standard Cleaning, PLUS:",
          items: [
            "Inside oven, refrigerator, and dishwasher",
            "Inside cabinets and drawers (emptied by client)",
            "Behind and under movable appliances",
            "Detailed baseboard and trim cleaning",
            "Light fixtures and ceiling fan cleaning",
            "Window sills, tracks, and interior glass",
            "Door frames and detailed door cleaning",
            "Detailed grout cleaning in bathrooms",
            "Inside microwave deep clean",
            "Shower door and tile deep scrub",
            "Closet floors and shelving (if accessible)",
            "Air vent cover cleaning",
          ],
        },
      ],
      process: [
        {
          step: "1",
          title: "Preparation Consultation",
          description: "We discuss areas needing extra attention",
        },
        {
          step: "2",
          title: "Systematic Deep Clean",
          description:
            "Room-by-room intensive cleaning (4-6 hours)",
        },
        {
          step: "3",
          title: "Detail Work",
          description:
            "Focus on often-missed areas and built-up grime",
        },
        {
          step: "4",
          title: "Final Walk-Through",
          description: "Complete inspection with you",
        },
      ],
      perfectFor: [
        {
          icon: "🌸",
          title: "Seasonal Cleaning",
          description: "Spring or fall deep refresh",
        },
        {
          icon: "🎉",
          title: "Special Events",
          description: "Preparing for holidays or gatherings",
        },
        {
          icon: "🔨",
          title: "Post-Renovation",
          description: "After construction or remodeling work",
        },
        {
          icon: "🏡",
          title: "Long Overdue",
          description:
            "Homes that haven't been professionally cleaned in months",
        },
      ],
    },
    moveInOut: {
      name: "Move In/Out Cleaning",
      price: formatPrice(lowestPrice("moveInOut")),
      tagline: "Stress-free move-in or move-out",
      pricingGuide: guide("moveInOut"),
      pricingNote: `Standard price + ${formatPrice(MOVE_IN_OUT_ADDON)} • Empty property required`,
      icon: HomeIcon,
      color: "text-primary-blue",
      bgColor: "bg-secondary-light-blue",
      whatIncluded: [
        {
          category: "Complete Deep Clean",
          items: [
            "Detailed cleaning of all surfaces in all rooms",
            "Baseboards, trim, and crown molding",
            "Inside all closets and storage areas",
          ],
        },
        {
          category: "Kitchen",
          items: [
            "Inside all cabinets and drawers",
            "All appliances inside and out",
            "Behind and under all appliances",
          ],
        },
        {
          category: "Bathrooms",
          items: [
            "Complete sanitization of all fixtures",
            "Grout and tile deep cleaning",
          ],
        },
        {
          category: "Final Touches",
          items: [
            "Interior window cleaning (all windows)",
            "Deep clean all flooring types",
            "Spot cleaning and scuff removal on walls",
            "Light fixtures and switch plates throughout",
            "Final polish and inspection",
          ],
        },
      ],
      process: [
        {
          step: "1",
          title: "Empty Property Required",
          description: "Property must be completely vacant",
        },
        {
          step: "2",
          title: "Top-to-Bottom Deep Clean",
          description: "6-8 hours of intensive cleaning",
        },
        {
          step: "3",
          title: "Final Details",
          description: "Touch-ups and final polish",
        },
        {
          step: "4",
          title: "Move-In Ready",
          description: "Property ready for new occupants",
        },
      ],
      perfectFor: [
        {
          icon: "🏘️",
          title: "Landlords",
          description: "Preparing for new tenants",
        },
        {
          icon: "💰",
          title: "Sellers",
          description: "Maximizing home appeal for sale",
        },
        {
          icon: "🔑",
          title: "Buyers",
          description: "Moving into a pre-owned home",
        },
        {
          icon: "📦",
          title: "Renters",
          description: "Getting your deposit back",
        },
      ],
    },
  };

  const serviceConfig = {
    ...baseConfig,
    airbnb: {
      name: SERVICE_NAMES.airbnb,
      price: formatPrice(lowestPrice("airbnb")),
      tagline: "Stress-free turnover experience",
      pricingGuide: guide("airbnb"),
      pricingNote: `Add ${formatPrice(AIRBNB_ADDONS.linens)} for linens • Add ${formatPrice(AIRBNB_ADDONS.supplyRestock)} for supply restock • Perfect for Airbnb and short-term rental turnovers`,
      icon: HomeIcon,
      color: "text-primary-blue",
      bgColor: "bg-secondary-light-blue",
      whatIncluded: [
        {
          category: "Turnover Cleaning",
          items: [
            "Full turnover clean between guests",
            "Trash taken out",
          ],
        },
        {
          category: "Kitchen & Bathrooms",
          items: [
            "Kitchen reset for the next guest",
            "Bathroom reset for the next guest",
          ],
        },
        {
          category: "Linens & Supplies",
          items: [
            `Fresh linens and towels staged (linen service +${formatPrice(AIRBNB_ADDONS.linens)})`,
            `Essentials restocked (+${formatPrice(AIRBNB_ADDONS.supplyRestock)})`,
          ],
        },
        {
          category: "Property Check",
          items: ["Damage or missing-item notes with photos"],
        },
      ],
      process: [
        {
          step: "1",
          title: "Book or Schedule",
          description: "Book a turnover or set a recurring schedule",
        },
        {
          step: "2",
          title: "Clean After Checkout",
          description: "We clean once your guest has checked out",
        },
        {
          step: "3",
          title: "Photo Report",
          description: "Get photos, plus notes on damage or missing items",
        },
        {
          step: "4",
          title: "Check-In Ready",
          description: "Ready for your next guest",
        },
      ],
      perfectFor: [
        {
          icon: "🏠",
          title: "Airbnb & VRBO Hosts",
          description: "Reliable turnovers between stays",
        },
        {
          icon: "🗝️",
          title: "Property Managers",
          description: "Managing short-term rentals",
        },
        {
          icon: "🌴",
          title: "Vacation Homes",
          description: "Guest-ready for every arrival",
        },
      ],
    },
  };

  const service = serviceConfig[serviceType];
  const IconComponent = service.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn">
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-slideUp"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-gray hover:text-neutral-dark transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header Section */}
        <div className="p-8 pb-6 border-b border-neutral-light">
          <div className="flex items-start gap-4">
            <div
              className={`w-16 h-16 ${service.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}
            >
              <IconComponent className={`w-8 h-8 ${service.color}`} />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold text-neutral-dark mb-2">
                {service.name}
              </h2>
              <p className="text-2xl font-bold text-primary-blue mb-2">
                Starting at {service.price}
              </p>
              <p className="text-neutral-gray">{service.tagline}</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* What's Included Section */}
          <section>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6">
              What's Included
            </h3>
            <div className="space-y-6">
              {service.whatIncluded.map((category, categoryIdx) => (
                <div key={categoryIdx}>
                  <h4 className="text-lg font-semibold text-neutral-dark mb-3">
                    {category.category}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {category.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                        <span className="text-neutral-gray text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Our Eco-Friendly Approach Section */}
          <section>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6 flex items-center gap-2">
              <Leaf className="w-6 h-6 text-green-600" />
              <span>Our Eco-Friendly Approach</span>
            </h3>
            <div className="bg-green-50 rounded-xl p-6 border-2 border-green-100">
              <p className="text-neutral-gray mb-4 leading-relaxed">
                We use exclusively premium, all-natural cleaning products for this
                service:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray text-sm">
                    100% biodegradable formulations
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray text-sm">
                    Plant-based, non-toxic ingredients
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray text-sm">
                    Safe for children, pets, and sensitive individuals
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray text-sm">
                    Powerful cleaning without harsh chemical fumes
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray text-sm">
                    Environmentally responsible disposal
                  </span>
                </li>
              </ul>
              <p className="text-neutral-gray leading-relaxed">
                You get the same spotless results with peace of mind that your
                home is truly clean—and healthy.
              </p>
            </div>
          </section>

          {/* Our Satisfaction Guarantee Section */}
          <section>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-primary-blue" />
              <span>Our Satisfaction Guarantee</span>
            </h3>
            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-100">
              <p className="text-neutral-gray leading-relaxed">
                We're so confident in our work that we guarantee your satisfaction. If we miss anything or you're not completely happy, just contact us within 24 hours and we'll return to make it right—free of charge. No hassle, no fine print, just exceptional service.
              </p>
            </div>
          </section>

          {/* The Process Section */}
          <section>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6">
              Our Process
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.process.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-secondary-light-blue rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-dark mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-neutral-gray">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Perfect For Section */}
          <section>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6">
              Perfect For
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.perfectFor.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-white border-2 border-neutral-light rounded-xl p-4 hover:border-primary-blue/40 transition-colors"
                >
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h4 className="font-semibold text-neutral-dark mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-neutral-gray">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing Guide Section */}
          {service.pricingGuide && (
            <section>
              <h3 className="text-2xl font-bold text-neutral-dark mb-6">
                Pricing Guide
              </h3>
              <div className="bg-gray-50 rounded-xl p-6 border-2 border-neutral-light">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {service.pricingGuide.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-neutral-light"
                    >
                      <span className="text-sm font-medium text-neutral-dark">
                        {item.size}
                      </span>
                      <span className="text-lg font-bold text-primary-blue">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                {service.pricingNote && (
                  <p className="text-sm text-neutral-gray italic mt-4">
                    {service.pricingNote}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Footer/CTA Section */}
        <div className="p-8 pt-6 border-t border-neutral-light bg-secondary-light-blue/30">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleGetQuote}
              className="flex-1 flex items-center justify-center gap-2 bg-primary-blue text-white px-6 py-3 rounded-full font-bold hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl"
            >
              Get Quote for {service.name}
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={handleViewAllServices}
              className="flex-1 flex items-center justify-center gap-2 bg-white text-neutral-dark px-6 py-3 rounded-full font-bold border-2 border-neutral-light hover:border-primary-blue hover:text-primary-blue transition-all"
            >
              View All Services
            </button>
          </div>
          <p className="text-center text-sm text-neutral-gray mt-4">
            Have questions? We're here to help!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;

