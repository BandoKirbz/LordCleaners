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
          _subject: "New Quote Request from LordCleaners Website",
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
    if (formData.serviceType === "Standard Cleaning") {
      if (formData.squareFootage === "Under 1,000 sq ft") {
        baseMin = 115;
        baseMax = 160;
      } else if (formData.squareFootage === "1,000 - 1,500 sq ft") {
        baseMin = 140;
        baseMax = 210;
      } else if (formData.squareFootage === "1,500 - 2,000 sq ft") {
        baseMin = 170;
        baseMax = 280;
      } else if (formData.squareFootage === "2,000 - 3,000 sq ft") {
        baseMin = 195;
        baseMax = 350;
      } else {
        baseMin = 280;
        baseMax = 400;
      }
    } else if (formData.serviceType === "Deep Cleaning") {
      const bedrooms = parseInt(formData.bedrooms) || 1;
      if (bedrooms === 1) {
        baseMin = 220;
        baseMax = 320;
      } else if (bedrooms === 2) {
        baseMin = 260;
        baseMax = 360;
      } else if (bedrooms === 3) {
        baseMin = 320;
        baseMax = 400;
      } else if (bedrooms === 4) {
        baseMin = 380;
        baseMax = 500;
      } else {
        baseMin = 400;
        baseMax = 600;
      }
    } else if (formData.serviceType === "Move In/Out Cleaning") {
      const bedrooms = parseInt(formData.bedrooms) || 1;
      if (bedrooms === 0 || formData.bedrooms === "Studio") {
        baseMin = 85;
        baseMax = 110;
      } else if (bedrooms === 1) {
        baseMin = 110;
        baseMax = 140;
      } else if (bedrooms === 2) {
        baseMin = 140;
        baseMax = 170;
      } else if (bedrooms === 3) {
        baseMin = 170;
        baseMax = 190;
      } else {
        baseMin = 190;
        baseMax = 250;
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
                        <option value="Under 1,000 sq ft">
                          Under 1,000 sq ft
                        </option>
                        <option value="1,000 - 1,500 sq ft">
                          1,000 - 1,500 sq ft
                        </option>
                        <option value="1,500 - 2,000 sq ft">
                          1,500 - 2,000 sq ft
                        </option>
                        <option value="2,000 - 3,000 sq ft">
                          2,000 - 3,000 sq ft
                        </option>
                        <option value="3,000 - 4,000 sq ft">
                          3,000 - 4,000 sq ft
                        </option>
                        <option value="Over 4,000 sq ft">
                          Over 4,000 sq ft
                        </option>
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
