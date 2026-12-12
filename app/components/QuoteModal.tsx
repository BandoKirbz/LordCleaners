"use client";

import { useState, useEffect, FormEvent, ReactNode } from "react";
import { X, CheckCircle2, Loader2, ImagePlus, ChevronDown } from "lucide-react";
import {
  SQFT_FORM_OPTIONS,
  SERVICE_NAMES,
  breakdownText,
  estimateFor,
  extraBathroomNote,
  formatRange,
  serviceIdFromName,
  sqftOptionLabel,
} from "@/lib/pricing";
import {
  MAX_IMAGES,
  MAX_IMAGE_BYTES,
  HONEYPOT_FIELD,
  CONTACT_FALLBACK,
  contactErrors,
  PREFERRED_TIMES,
} from "@/lib/quote";
import { zipError as checkZip, zipNotice } from "@/lib/serviceArea";
import { PHONE_DISPLAY, PRIMARY_CTA } from "@/lib/site";

interface Photo {
  file: File;
  url: string;
}

/** Downscale + re-encode as JPEG in the browser (handles big phone photos and strips EXIF/GPS). */
async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  let maxSide = 1600;
  for (let q = 0.82; ; q -= 0.12) {
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", Math.max(q, 0.4)));
    if (blob && (blob.size <= MAX_IMAGE_BYTES * 0.9 || (q <= 0.4 && maxSide <= 900))) {
      bitmap.close();
      return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    }
    if (q <= 0.4) maxSide = 900;
  }
}

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
}

const EMPTY_FORM = {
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
  preferredTime: "",
};

type FormErrors = Record<string, string>;

const SERVICE_OPTIONS = [...Object.values(SERVICE_NAMES), "Not Sure - Help Me Choose"];

const inputClass = (error?: string) =>
  `w-full px-4 py-3 rounded-lg border-2 bg-white text-base ${
    error ? "border-red-500" : "border-neutral-light focus:border-primary-blue"
  } focus:ring-2 focus:ring-primary-blue focus:outline-none transition-all`;

// Declared outside the modal so inputs keep focus between renders.
function Field({
  id,
  label,
  required,
  error,
  note,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  /** Pass a string (or "") to reserve a polite status region under the input. */
  note?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-neutral-dark mb-1.5">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
      {note !== undefined && (
        <div role="status">
          {note && (
            <p id={`${id}-note`} className="mt-1 rounded-lg border border-neutral-light bg-secondary-light-blue px-3 py-2 text-sm text-neutral-dark">
              {note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Choices({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-neutral-dark mb-1.5">{legend}</legend>
      <div className="flex flex-wrap gap-4">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 cursor-pointer text-sm text-neutral-gray">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
              className="w-4 h-4"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function QuoteModal({ isOpen, onClose, preSelectedService = "" }: QuoteModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<{ email: string; phone: string } | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [zipTouched, setZipTouched] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState({ ...EMPTY_FORM, serviceType: preSelectedService });

  // Update serviceType when preSelectedService changes
  useEffect(() => {
    if (preSelectedService && isOpen) {
      setFormData((prev) => ({ ...prev, serviceType: preSelectedService }));
    }
  }, [preSelectedService, isOpen]);

  // Prevent body scroll while open; reset the form when closed
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      if (!sentTo) {
        setFormData({ ...EMPTY_FORM, serviceType: preSelectedService || "" });
        setErrors({});
        setZipTouched(false);
        setSubmitError("");
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, sentTo, preSelectedService]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));

    if (name === "zipCode") setZipTouched(false);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        // "phone or email" errors clear together
        if (name === "phone" || name === "email") {
          delete next.phone;
          delete next.email;
        }
        return next;
      });
    }
  };

  const handlePhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    setPhotoError("");
    const room = MAX_IMAGES - photos.length;
    if (picked.length > room) setPhotoError(`You can attach up to ${MAX_IMAGES} photos.`);
    const added: Photo[] = [];
    for (const file of picked.slice(0, Math.max(room, 0))) {
      if (!file.type.startsWith("image/")) {
        setPhotoError("Only image files are allowed.");
        continue;
      }
      try {
        const small = await compressImage(file);
        added.push({ file: small, url: URL.createObjectURL(small) });
      } catch {
        setPhotoError("Couldn't read one of those photos. Try a JPG or PNG.");
      }
    }
    setPhotos((prev) => [...prev, ...added]);
  };

  const removePhoto = (url: string) => {
    URL.revokeObjectURL(url);
    setPhotos((prev) => prev.filter((p) => p.url !== url));
  };

  const validateForm = (): boolean => {
    const next: FormErrors = {};
    if (!formData.serviceType) next.serviceType = "Please select a service";
    if (!formData.squareFootage) next.squareFootage = "Please select the size";
    if (!formData.bedrooms) next.bedrooms = "Please select bedrooms";
    if (!formData.bathrooms) next.bathrooms = "Please select bathrooms";
    const zipProblem = checkZip(formData.zipCode);
    if (zipProblem) next.zipCode = zipProblem;
    if (!formData.name.trim()) next.name = "Name is required";
    Object.assign(next, contactErrors(formData.email, formData.phone));
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const calculateEstimate = (): string | null => {
    const service = serviceIdFromName(formData.serviceType);
    if (!service || !formData.squareFootage || !formData.bedrooms || !formData.bathrooms) return null;
    // Estimate comes from lib/pricing.ts (same numbers as the website table)
    const range = estimateFor(service, formData.squareFootage, parseFloat(formData.bathrooms) || 1);
    return range ? formatRange(range) : null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const estimate = calculateEstimate();
      let estimateText = "Unable to calculate (missing required fields)";
      let estimateDetails = "";
      if (estimate) {
        estimateText = estimate;
        const service = serviceIdFromName(formData.serviceType);
        if (service) estimateDetails = breakdownText(service, formData.squareFootage, estimateText);
      }

      const body = new FormData();
      const fields: Record<string, string> = {
        ...formData,
        inHomeEstimate: formData.inHomeEstimate ? "Yes" : "No",
        estimatedPrice: estimateText + estimateDetails,
        [HONEYPOT_FIELD]: honeypot,
      };
      for (const [k, v] of Object.entries(fields)) body.append(k, v);
      photos.forEach((p) => body.append("images", p.file, p.file.name));

      const response = await fetch("/api/quote", { method: "POST", body });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Submission failed");
      }
      setSentTo({ email: formData.email.trim(), phone: formData.phone.trim() });
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
      setShowMore(false);
      setFormData({ ...EMPTY_FORM });
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message !== "Submission failed"
          ? error.message
          : `Oops! Something went wrong. ${CONTACT_FALLBACK}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSentTo(null);
    setSubmitError("");
    setErrors({});
    onClose();
  };

  const estimatedPrice = calculateEstimate();
  // Speak up once the ZIP is complete, left, or submitted; not on the first keystroke.
  const zipError =
    zipTouched || errors.zipCode || formData.zipCode.length === 5
      ? (checkZip(formData.zipCode) ?? undefined)
      : undefined;
  const zipNote = zipNotice(formData.zipCode) ?? "";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" onClick={handleClose}>
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        style={{ animation: "fadeIn 0.2s ease-in-out" }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "slideUp 0.3s ease-out" }}
      >
        {/* Header: title and close button sit side by side so they never overlap */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 lg:px-8 border-b border-neutral-light">
          <div>
            <h2 id="quote-title" className="text-2xl font-extrabold text-neutral-dark">
              {sentTo ? "Request received" : "Get your price"}
            </h2>
            {!sentTo && (
              <p className="text-sm text-neutral-gray mt-1">
                A quote request: we confirm your price within 24 hours. No payment due today.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-neutral-light hover:bg-neutral-gray/20 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-neutral-dark" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 lg:p-8">
          {sentTo ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-lg text-neutral-gray mb-4">
                Thank you! Next, we&apos;ll reply with your exact price within 24
                hours{" "}
                {sentTo.email && sentTo.phone
                  ? "by phone or email"
                  : sentTo.email
                    ? "by email"
                    : "by phone"}{" "}
                (
                <span className="font-semibold text-primary-blue">
                  {[sentTo.phone, sentTo.email].filter(Boolean).join(" · ")}
                </span>
                ).
              </p>
              <p className="text-neutral-gray mb-6">
                This is a quote request, not a booking yet. No payment until after
                the clean.
              </p>
              <p className="text-sm text-neutral-gray mb-6">Need us sooner? Call or text {PHONE_DISPLAY}.</p>
              <button
                onClick={handleClose}
                className="bg-primary-blue text-white px-8 py-3 rounded-full font-bold hover:bg-primary-blue-hover transition-all shadow-lg"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <Field id="serviceType" label="Service" required error={errors.serviceType}>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className={inputClass(errors.serviceType)}
                >
                  <option value="">Select a service</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <Field id="squareFootage" label="Size" required error={errors.squareFootage}>
                    <select
                      id="squareFootage"
                      name="squareFootage"
                      value={formData.squareFootage}
                      onChange={handleChange}
                      className={inputClass(errors.squareFootage)}
                    >
                      <option value="">Sq ft</option>
                      {SQFT_FORM_OPTIONS.map((s) => (
                        <option key={s} value={s}>{sqftOptionLabel(s)}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field id="bedrooms" label="Bedrooms" required error={errors.bedrooms}>
                  <select
                    id="bedrooms"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className={inputClass(errors.bedrooms)}
                  >
                    <option value="">Beds</option>
                    {["1", "2", "3", "4", "5+"].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </Field>
                <Field id="bathrooms" label="Bathrooms" required error={errors.bathrooms}>
                  <select
                    id="bathrooms"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className={inputClass(errors.bathrooms)}
                  >
                    <option value="">Baths</option>
                    {["1", "1.5", "2", "2.5", "3", "3.5", "4+"].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </Field>
              </div>

              {estimatedPrice && (
                <div className="bg-primary-blue/10 border-2 border-primary-blue/30 rounded-xl px-4 py-3" aria-live="polite">
                  <p className="text-sm font-semibold text-neutral-dark">Your estimated range</p>
                  <p className="text-2xl font-extrabold text-primary-blue">{estimatedPrice}</p>
                  <p className="text-xs text-neutral-gray">Final price depends on home condition and requests.</p>
                  {serviceIdFromName(formData.serviceType) === "standard" && (
                    <p className="mt-1 text-xs text-neutral-gray">{extraBathroomNote}</p>
                  )}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <Field id="name" label="Name" required error={errors.name}>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass(errors.name)}
                  />
                </Field>
                <Field id="zipCode" label="ZIP code" required error={zipError} note={zipNote}>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={5}
                    value={formData.zipCode}
                    onChange={handleChange}
                    onBlur={() => setZipTouched(true)}
                    aria-invalid={zipError ? true : undefined}
                    aria-describedby={zipError ? "zipCode-error" : zipNote ? "zipCode-note" : undefined}
                    className={inputClass(zipError)}
                  />
                </Field>
              </div>

              <div>
                <p className="text-sm text-neutral-gray mb-2">
                  Phone and email help us reach you fastest — at least one is required <span className="text-red-600">*</span>
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass(errors.phone)}
                    />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass(errors.email)}
                    />
                  </Field>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowMore((v) => !v)}
                aria-expanded={showMore}
                aria-controls="more-details"
                className="w-full flex items-center justify-between rounded-lg border-2 border-neutral-light px-4 py-3 text-sm font-semibold text-neutral-dark hover:border-primary-blue"
              >
                <span>
                  More details and photos (optional)
                  {photos.length > 0 && ` · ${photos.length} photo${photos.length > 1 ? "s" : ""}`}
                </span>
                <ChevronDown className={`w-5 h-5 transition-transform ${showMore ? "rotate-180" : ""}`} />
              </button>

              {showMore && (
                <div id="more-details" className="space-y-5">
                  <fieldset>
                    <legend className="block text-sm font-medium text-neutral-dark mb-1">Photos of the space</legend>
                    <p className="text-xs text-neutral-gray mb-3">
                      Up to {MAX_IMAGES} photos (kitchen, bathrooms, problem areas) help us price accurately.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {photos.map((p, i) => (
                        <div key={p.url} className="relative w-20 h-20">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.url} alt={`Upload ${i + 1}`} className="w-20 h-20 object-cover rounded-lg border border-neutral-light" />
                          <button
                            type="button"
                            onClick={() => removePhoto(p.url)}
                            aria-label={`Remove photo ${i + 1}`}
                            className="absolute -top-2 -right-2 bg-neutral-dark text-white rounded-full w-6 h-6 flex items-center justify-center"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      {photos.length < MAX_IMAGES && (
                        <label className="w-20 h-20 flex flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-neutral-light text-neutral-gray text-xs cursor-pointer hover:border-primary-blue hover:text-primary-blue transition-colors focus-within:ring-2 focus-within:ring-primary-blue">
                          <ImagePlus className="w-5 h-5" />
                          Add
                          <input type="file" accept="image/*" multiple onChange={handlePhotos} className="sr-only" />
                        </label>
                      )}
                    </div>
                    {photoError && <p role="alert" className="text-red-600 text-sm mt-2">{photoError}</p>}
                  </fieldset>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                    <Field id="propertyType" label="Property type">
                      <select id="propertyType" name="propertyType" value={formData.propertyType} onChange={handleChange} className={inputClass()}>
                        <option value="">Select property type</option>
                        {["House", "Apartment", "Condo", "Office/Commercial", "Other"].map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </Field>
                    </div>
                    <Field id="preferredDate" label="Preferred date">
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className={inputClass()}
                      />
                    </Field>
                    <Field id="preferredTime" label="Preferred Time">
                      <select id="preferredTime" name="preferredTime" value={formData.preferredTime} onChange={handleChange} className={inputClass()}>
                        <option value="">No preference given</option>
                        {PREFERRED_TIMES.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Choices legend="How often?" name="frequency" options={["One-Time", "Weekly", "Bi-Weekly", "Monthly"]} value={formData.frequency} onChange={handleChange} />
                  <Choices legend="Best way to reach you" name="contactMethod" options={["Email", "Phone", "Text"]} value={formData.contactMethod} onChange={handleChange} />
                  <Choices legend="Do you have pets?" name="hasPets" options={["Yes", "No"]} value={formData.hasPets} onChange={handleChange} />

                  <Field id="specialRequests" label="Special requests or areas of concern">
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows={3}
                      className={`${inputClass()} resize-none`}
                    />
                  </Field>

                  <Field id="referralSource" label="How did you hear about us?">
                    <select id="referralSource" name="referralSource" value={formData.referralSource} onChange={handleChange} className={inputClass()}>
                      <option value="">Select an option</option>
                      {["Google Search", "Social Media", "Friend/Family Referral", "Flyer/Advertisement", "Other"].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </Field>

                  <label className="flex items-center gap-2 cursor-pointer text-sm text-neutral-gray">
                    <input type="checkbox" name="inHomeEstimate" checked={formData.inHomeEstimate} onChange={handleChange} className="w-4 h-4" />
                    I&apos;d prefer an in-person quote
                  </label>
                </div>
              )}

              {/* Honeypot: hidden from people, bots fill it */}
              <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
                <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
                <input id={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name={HONEYPOT_FIELD} />
              </div>

              {submitError && (
                <div role="alert" className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-700">{submitError}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-blue-hover transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  PRIMARY_CTA
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
