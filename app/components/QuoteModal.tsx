"use client";

import { useState, useEffect, FormEvent } from "react";
import { X, CheckCircle2, Loader2 } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  contactMethod: string;
  propertyType: string;
  squareFootage: string;
  serviceType: string;
  frequency: string;
  bedrooms: string;
  bathrooms: string;
  zipCode: string;
  hasPets: string;
  specialRequests: string;
  inHomeEstimate: boolean;
  referralSource: string;
  preferredDate: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function QuoteModal({
  isOpen,
  onClose,
  preSelectedService = "",
}: QuoteModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    contactMethod: "",
    propertyType: "",
    squareFootage: "",
    serviceType: preSelectedService,
    frequency: "",
    bedrooms: "",
    bathrooms: "",
    zipCode: "",
    hasPets: "",
    specialRequests: "",
    inHomeEstimate: false,
    referralSource: "",
    preferredDate: "",
  });

  // Update serviceType when preSelectedService changes
  useEffect(() => {
    if (preSelectedService && isOpen) {
      setFormData((prev) => ({
        ...prev,
        serviceType: preSelectedService,
      }));
    }
  }, [preSelectedService, isOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent body scroll when modal is open and reset form when closing
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      // Reset form when modal closes (unless it's a success state)
      // But preserve preSelectedService if provided
      if (!isSuccess) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          contactMethod: "",
          propertyType: "",
          squareFootage: "",
          serviceType: preSelectedService || "",
          frequency: "",
          bedrooms: "",
          bathrooms: "",
          zipCode: "",
          hasPets: "",
          specialRequests: "",
          inHomeEstimate: false,
          referralSource: "",
          preferredDate: "",
        });
        setErrors({});
        setSubmitError("");
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, isSuccess, preSelectedService]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required fields validation
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.contactMethod) {
      newErrors.contactMethod = "Please select a preferred contact method";
    }
    if (!formData.propertyType) {
      newErrors.propertyType = "Please select a property type";
    }
    if (!formData.squareFootage) {
      newErrors.squareFootage = "Please select square footage";
    }
    if (!formData.serviceType) {
      newErrors.serviceType = "Please select a service type";
    }
    if (!formData.frequency) {
      newErrors.frequency = "Please select cleaning frequency";
    }
    if (!formData.bedrooms) {
      newErrors.bedrooms = "Please select number of bedrooms";
    }
    if (!formData.bathrooms) {
      newErrors.bathrooms = "Please select number of bathrooms";
    }
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (!/^\d{5}$/.test(formData.zipCode)) {
      newErrors.zipCode = "Please enter a valid 5-digit ZIP code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Calculate estimated price before submission
      const estimatedPrice = calculateEstimate();

      // Format the estimate for email
      let estimateText = "Unable to calculate (missing required fields)";
      let estimateDetails = "";

      if (estimatedPrice) {
        estimateText = estimatedPrice;

        // Add pricing breakdown details for business owners
        if (formData.serviceType === "Deep Cleaning") {
          estimateDetails = `\n\nPRICING BREAKDOWN:\n- Base Standard Cleaning: Based on ${formData.squareFootage}\n- Deep Cleaning Add-on: +$120\n- Estimated Total: ${estimateText}`;
        } else if (formData.serviceType === "Move In/Out Cleaning") {
          estimateDetails = `\n\nPRICING BREAKDOWN:\n- Base Standard Cleaning: Based on ${formData.squareFootage}\n- Move In/Out Add-on: +$140\n- Estimated Total: ${estimateText}`;
        } else if (
          formData.serviceType === "Airbnb / Short-Term Rental Turnover"
        ) {
          estimateDetails = `\n\nPRICING BREAKDOWN:\n- Airbnb Turnover Rate: ${estimateText} (based on ${formData.squareFootage})\n- Note: Add-ons available (Linen: +$30, Supply reset: +$20)`;
        } else {
          estimateDetails = `\n\nPRICING BREAKDOWN:\n- Standard Cleaning Rate: ${estimateText} (based on ${formData.squareFootage})`;
        }
      }

      // TODO: Replace 'YOUR_FORMSPREE_ID' with actual Formspree form ID after creating account at formspree.io
      // Create account at https://formspree.io and get your form ID
      // Then replace YOUR_FORMSPREE_ID in the URL below
      const response = await fetch("https://formspree.io/f/xangrnep", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _to: "lordkiqs@gmail.com",
          _subject: `💰 Quote Request - ${formData.serviceType} - Est: ${estimateText}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          contactMethod: formData.contactMethod,
          propertyType: formData.propertyType,
          squareFootage: formData.squareFootage,
          serviceType: formData.serviceType,
          frequency: formData.frequency,
          bedrooms: formData.bedrooms,
          bathrooms: formData.bathrooms,
          zipCode: formData.zipCode,
          hasPets: formData.hasPets || "Not specified",
          specialRequests: formData.specialRequests || "None",
          inHomeEstimate: formData.inHomeEstimate ? "Yes" : "No",
          referralSource: formData.referralSource || "Not specified",
          preferredDate: formData.preferredDate || "Not specified",
          estimatedPrice: estimateText,
          // Include a formatted message for easy reading
          message: `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 ESTIMATED PRICE: ${estimateText}${estimateDetails}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SERVICE DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Service Type: ${formData.serviceType}
Property Type: ${formData.propertyType}
Square Footage: ${formData.squareFootage}
Bedrooms: ${formData.bedrooms}
Bathrooms: ${formData.bathrooms}
Frequency: ${formData.frequency}
Preferred Service Date: ${formData.preferredDate || "Not specified"}

CUSTOMER INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Preferred Contact Method: ${formData.contactMethod}
ZIP Code: ${formData.zipCode}

ADDITIONAL INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Has Pets: ${formData.hasPets || "Not specified"}
In-Home Estimate Requested: ${formData.inHomeEstimate ? "Yes" : "No"}
Special Requests: ${formData.specialRequests || "None"}
Referral Source: ${formData.referralSource || "Not specified"}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This is an automated quote request from the LordCleaners website.
Estimated price is based on provided information and may vary based on actual home condition.`,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          contactMethod: "",
          propertyType: "",
          squareFootage: "",
          serviceType: "",
          frequency: "",
          bedrooms: "",
          bathrooms: "",
          zipCode: "",
          hasPets: "",
          specialRequests: "",
          inHomeEstimate: false,
          referralSource: "",
          preferredDate: "",
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      setSubmitError(
        "Oops! Something went wrong. Please try again or email us directly at lordkiqs@gmail.com"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setSubmitError("");
    setErrors({});
    onClose();
  };

  // Calculate estimated price range
  const calculateEstimate = (): string | null => {
    if (
      !formData.serviceType ||
      !formData.squareFootage ||
      !formData.bedrooms ||
      !formData.bathrooms
    ) {
      return null;
    }

    let baseMin = 0;
    let baseMax = 0;

    // Base pricing by service type and square footage
    let standardBasePrice = 0;

    // Calculate Standard Cleaning base price
    if (
      formData.serviceType === "Standard Cleaning" ||
      formData.serviceType === "Deep Cleaning" ||
      formData.serviceType === "Move In/Out Cleaning"
    ) {
      if (formData.squareFootage === "0 to 750 sq ft") {
        standardBasePrice = 115;
      } else if (formData.squareFootage === "751 to 1000 sq ft") {
        standardBasePrice = 135;
      } else if (formData.squareFootage === "1001 to 1250 sq ft") {
        standardBasePrice = 155;
      } else if (formData.squareFootage === "1251 to 1500 sq ft") {
        standardBasePrice = 175;
      } else if (formData.squareFootage === "1501 to 2000 sq ft") {
        standardBasePrice = 200;
      } else if (formData.squareFootage === "2001 to 2500 sq ft") {
        standardBasePrice = 240;
      } else if (formData.squareFootage === "2501 to 3000 sq ft") {
        standardBasePrice = 280;
      } else if (formData.squareFootage === "Over 3000 sq ft") {
        // Custom quote - base + $35 per 500 sq ft
        // For estimate, we'll use a range based on 3000 sq ft base
        standardBasePrice = 280;
        baseMin = standardBasePrice;
        baseMax = standardBasePrice + 100; // Estimate for custom quote
      }
    }

    // Apply service-specific pricing
    if (formData.serviceType === "Standard Cleaning") {
      if (formData.squareFootage === "Over 3000 sq ft") {
        // Already set above
      } else {
        baseMin = standardBasePrice;
        baseMax = standardBasePrice + 20; // Small range for estimate
      }
    } else if (formData.serviceType === "Deep Cleaning") {
      // Deep = Standard + $120
      if (formData.squareFootage === "Over 3000 sq ft") {
        baseMin = standardBasePrice + 120;
        baseMax = standardBasePrice + 220;
      } else {
        baseMin = standardBasePrice + 120;
        baseMax = standardBasePrice + 140;
      }
    } else if (formData.serviceType === "Move In/Out Cleaning") {
      // Move In/Out = Standard + $140
      if (formData.squareFootage === "Over 3000 sq ft") {
        baseMin = standardBasePrice + 140;
        baseMax = standardBasePrice + 240;
      } else {
        baseMin = standardBasePrice + 140;
        baseMax = standardBasePrice + 160;
      }
    } else if (formData.serviceType === "Airbnb / Short-Term Rental Turnover") {
      // Airbnb has its own pricing structure
      if (formData.squareFootage === "0 to 750 sq ft") {
        baseMin = 85;
        baseMax = 85;
      } else if (formData.squareFootage === "751 to 1000 sq ft") {
        baseMin = 105;
        baseMax = 105;
      } else if (
        formData.squareFootage === "1001 to 1250 sq ft" ||
        formData.squareFootage === "1251 to 1500 sq ft"
      ) {
        // Both map to 1001-1500 range
        baseMin = 130;
        baseMax = 130;
      } else if (formData.squareFootage === "1501 to 2000 sq ft") {
        baseMin = 160;
        baseMax = 160;
      } else if (formData.squareFootage === "2001 to 2500 sq ft") {
        baseMin = 185;
        baseMax = 185;
      } else if (formData.squareFootage === "2501 to 3000 sq ft") {
        baseMin = 215;
        baseMax = 215;
      } else if (formData.squareFootage === "Over 3000 sq ft") {
        baseMin = 215;
        baseMax = 250; // Custom quote estimate
      }
    }

    // Adjust for extra bathrooms (Standard Cleaning only)
    if (formData.serviceType === "Standard Cleaning") {
      const bathrooms = parseFloat(formData.bathrooms) || 1;
      if (bathrooms > 2) {
        const extraBaths = Math.floor(bathrooms - 2);
        baseMin += extraBaths * 25;
        baseMax += extraBaths * 25;
      }
    }

    if (baseMin > 0 && baseMax > 0) {
      return `$${baseMin}-${baseMax}`;
    }

    return null;
  };

  const estimatedPrice = calculateEstimate();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        style={{ animation: "fadeIn 0.2s ease-in-out" }}
      ></div>

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: "slideUp 0.3s ease-out",
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-neutral-light hover:bg-neutral-gray/20 transition-colors"
          aria-label="Close modal"
        >
          {mounted && <X className="w-5 h-5 text-neutral-dark" />}
        </button>

        {/* Content */}
        <div className="p-6 lg:p-8">
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-8">
              {mounted && (
                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
              )}
              <h2 className="text-3xl font-extrabold text-neutral-dark mb-4">
                Quote Request Received!
              </h2>
              <p className="text-lg text-neutral-gray mb-2">
                Thank you! We've received your request and will email you a
                personalized quote within 24 hours. Check your inbox at{" "}
                <span className="font-semibold text-primary-blue">
                  {formData.email}
                </span>
                .
              </p>
              <div className="bg-blue-50 border-l-4 border-primary-blue rounded-lg p-4 mb-6 text-left">
                <p className="text-sm font-semibold text-neutral-dark mb-2">
                  📋 Quick Note:
                </p>
                <p className="text-sm text-neutral-gray">
                  Our quotes assume reasonably maintained homes. If you have
                  significant clutter or special circumstances, please mention
                  this in your quote request or share photos for the most
                  accurate pricing!
                </p>
              </div>
              <p className="text-sm text-neutral-gray mb-8">
                Need immediate assistance? Call us at (407) 536-7428
              </p>
              <button
                onClick={handleClose}
                className="bg-primary-blue text-white px-8 py-3 rounded-full font-bold hover:bg-primary-blue-hover transition-all shadow-lg"
              >
                Close
              </button>
            </div>
          ) : (
            /* Form */
            <>
              <h2 className="text-3xl font-extrabold text-neutral-dark mb-2">
                Get Your Free Quote
              </h2>
              <p className="text-neutral-gray mb-8">
                Fill out the form below and we'll send you a personalized quote
                within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-bold text-neutral-dark mb-4">
                    Personal Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.name
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-neutral-dark mb-2"
                        >
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border-2 ${
                            errors.email
                              ? "border-red-500"
                              : "border-neutral-light focus:border-primary-blue"
                          } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-500">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-neutral-dark mb-2"
                        >
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border-2 ${
                            errors.phone
                              ? "border-red-500"
                              : "border-neutral-light focus:border-primary-blue"
                          } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                          placeholder="(555) 123-4567"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-red-500">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-dark mb-2">
                        Preferred Contact Method{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-4">
                        {["Email", "Phone", "Text"].map((method) => (
                          <label
                            key={method}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="contactMethod"
                              value={method}
                              checked={formData.contactMethod === method}
                              onChange={handleChange}
                              className="w-4 h-4 text-primary-blue focus:ring-primary-blue"
                            />
                            <span className="text-neutral-gray">{method}</span>
                          </label>
                        ))}
                      </div>
                      {errors.contactMethod && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.contactMethod}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div>
                  <h3 className="text-lg font-bold text-neutral-dark mb-4">
                    Service Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="propertyType"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Property Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.propertyType
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                      >
                        <option value="">Select property type</option>
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Condo">Condo</option>
                        <option value="Office/Commercial">
                          Office/Commercial
                        </option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.propertyType && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.propertyType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="squareFootage"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Approximate Square Footage{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="squareFootage"
                        name="squareFootage"
                        value={formData.squareFootage}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.squareFootage
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                      >
                        <option value="">Select square footage</option>
                        <option value="0 to 750 sq ft">0 to 750 sq ft</option>
                        <option value="751 to 1000 sq ft">
                          751 to 1000 sq ft
                        </option>
                        <option value="1001 to 1250 sq ft">
                          1001 to 1250 sq ft
                        </option>
                        <option value="1251 to 1500 sq ft">
                          1251 to 1500 sq ft
                        </option>
                        <option value="1501 to 2000 sq ft">
                          1501 to 2000 sq ft
                        </option>
                        <option value="2001 to 2500 sq ft">
                          2001 to 2500 sq ft
                        </option>
                        <option value="2501 to 3000 sq ft">
                          2501 to 3000 sq ft
                        </option>
                        <option value="Over 3000 sq ft">Over 3000 sq ft</option>
                      </select>
                      {errors.squareFootage && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.squareFootage}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="serviceType"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Service Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.serviceType
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                      >
                        <option value="">Select service type</option>
                        <option value="Standard Cleaning">
                          Standard Cleaning
                        </option>
                        <option value="Deep Cleaning">Deep Cleaning</option>
                        <option value="Move In/Out Cleaning">
                          Move In/Out Cleaning
                        </option>
                        <option value="Airbnb / Short-Term Rental Turnover">
                          Airbnb / Short-Term Rental Turnover
                        </option>
                        <option value="Not Sure - Help Me Choose">
                          Not Sure - Help Me Choose
                        </option>
                      </select>
                      {errors.serviceType && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.serviceType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-dark mb-2">
                        Cleaning Frequency{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {["One-Time", "Weekly", "Bi-Weekly", "Monthly"].map(
                          (freq) => (
                            <label
                              key={freq}
                              className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-secondary-light-blue transition-colors"
                            >
                              <input
                                type="radio"
                                name="frequency"
                                value={freq}
                                checked={formData.frequency === freq}
                                onChange={handleChange}
                                className="w-4 h-4 text-primary-blue focus:ring-primary-blue"
                              />
                              <span className="text-sm text-neutral-gray">
                                {freq}
                              </span>
                            </label>
                          )
                        )}
                      </div>
                      {errors.frequency && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.frequency}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bedrooms"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Number of Bedrooms{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="bedrooms"
                        name="bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.bedrooms
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                      >
                        <option value="">Select bedrooms</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5+">5+</option>
                      </select>
                      {errors.bedrooms && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.bedrooms}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bathrooms"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Number of Bathrooms{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="bathrooms"
                        name="bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.bathrooms
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                      >
                        <option value="">Select bathrooms</option>
                        <option value="1">1</option>
                        <option value="1.5">1.5</option>
                        <option value="2">2</option>
                        <option value="2.5">2.5</option>
                        <option value="3">3</option>
                        <option value="3.5">3.5</option>
                        <option value="4+">4+</option>
                      </select>
                      {errors.bathrooms && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.bathrooms}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="zipCode"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        ZIP Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        maxLength={5}
                        pattern="[0-9]{5}"
                        className={`w-full px-4 py-3 rounded-lg border-2 ${
                          errors.zipCode
                            ? "border-red-500"
                            : "border-neutral-light focus:border-primary-blue"
                        } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`}
                        placeholder="12345"
                      />
                      {errors.zipCode && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.zipCode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Estimated Price Display */}
                {estimatedPrice && (
                  <div className="bg-primary-blue/10 border-2 border-primary-blue/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      {mounted && (
                        <CheckCircle2 className="w-6 h-6 text-primary-blue flex-shrink-0" />
                      )}
                      <h3 className="text-lg font-bold text-neutral-dark">
                        Your Estimated Range
                      </h3>
                    </div>
                    <div className="text-3xl font-extrabold text-primary-blue mb-2">
                      {estimatedPrice}
                    </div>
                    <p className="text-sm text-neutral-gray">
                      Exact quote provided within 24 hours. Final price depends
                      on home condition, special requests, and specific needs.
                    </p>
                  </div>
                )}

                {/* Additional Information */}
                <div>
                  <h3 className="text-lg font-bold text-neutral-dark mb-4">
                    Additional Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-dark mb-2">
                        Do you have pets?
                      </label>
                      <div className="flex gap-4">
                        {["Yes", "No"].map((option) => (
                          <label
                            key={option}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="hasPets"
                              value={option}
                              checked={formData.hasPets === option}
                              onChange={handleChange}
                              className="w-4 h-4 text-primary-blue focus:ring-primary-blue"
                            />
                            <span className="text-neutral-gray">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="specialRequests"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Any special requests or areas of concern?
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border-2 border-neutral-light focus:border-primary-blue focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all resize-none"
                        placeholder="Tell us about any specific areas that need extra attention, special requirements, or questions you have..."
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="inHomeEstimate"
                          checked={formData.inHomeEstimate}
                          onChange={handleChange}
                          className="w-4 h-4 text-primary-blue focus:ring-primary-blue rounded"
                        />
                        <span className="text-sm text-neutral-gray">
                          Yes, I'd prefer an in-person quote for accuracy
                        </span>
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        Preferred Service Date{" "}
                        <span className="text-neutral-gray text-xs">
                          (Optional)
                        </span>
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 rounded-lg border-2 border-neutral-light focus:border-primary-blue focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all"
                      />
                      <p className="mt-1 text-xs text-neutral-gray">
                        Let us know when you'd like the service (if you have a
                        preference)
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="referralSource"
                        className="block text-sm font-medium text-neutral-dark mb-2"
                      >
                        How did you hear about us?
                      </label>
                      <select
                        id="referralSource"
                        name="referralSource"
                        value={formData.referralSource}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-neutral-light focus:border-primary-blue focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all"
                      >
                        <option value="">Select an option</option>
                        <option value="Google Search">Google Search</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Friend/Family Referral">
                          Friend/Family Referral
                        </option>
                        <option value="Flyer/Advertisement">
                          Flyer/Advertisement
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {submitError && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-600">{submitError}</p>
                  </div>
                )}

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        {mounted && (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        )}
                        Submitting...
                      </>
                    ) : (
                      "Get My Free Quote"
                    )}
                  </button>
                  <p className="text-xs text-neutral-gray text-center mt-2">
                    We'll respond within 24 hours with your personalized quote
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
