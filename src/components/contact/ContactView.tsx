'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { siteConfig } from '@/data/site';
import { submitLeadToZoho } from '@/lib/leadTracking';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr';

type Step = 1 | 2 | 3 | 'success';

interface FormData {
  serviceInterest: string;
  carModel: string;
  carStatus: string;
  name: string;
  mobile: string;
  contactPreference: 'WhatsApp' | 'Phone Call';
}

const INITIAL_DATA: FormData = {
  serviceInterest: '',
  carModel: '',
  carStatus: '',
  name: '',
  mobile: '',
  contactPreference: 'WhatsApp',
};

const SERVICES = [
  { id: 'PPF', label: 'Paint Protection Film', sub: 'BASF RODIM self-healing TPU' },
  { id: 'Ceramic', label: 'Ceramic / Graphene', sub: 'Gloss & hydrophobic defense' },
  { id: 'Correction', label: 'Paint Correction', sub: 'Swirl & haze removal' },
  { id: 'Detailing', label: 'Detailing & Restoration', sub: 'Deep studio & interior care' },
  { id: 'Not Sure', label: 'Not Sure — Advise Me', sub: 'Recommend after inspection' },
] as const;

const CAR_STATUSES = [
  'Brand New / Delivery Due',
  'Recently Bought (< 6 months)',
  'Daily Driven / Used',
] as const;

export function ContactView() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const whatsappBase = `https://wa.me/${siteConfig.contact.phoneRaw.replace('+', '')}`;
  const defaultWhatsappUrl = `${whatsappBase}?text=${encodeURIComponent(
    "Hi Optimum Detailerz, I'd like to enquire about detailing services for my car."
  )}`;

  const updateForm = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    if (key === 'mobile') setPhoneError('');
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = formData.mobile.replace(/\s+/g, '');
    if (!/^[0-9]{10}$/.test(cleaned)) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setIsSubmitting(true);
    await submitLeadToZoho({
      name: formData.name,
      mobile: cleaned,
      carModel: formData.carModel,
      carStatus: formData.carStatus,
      serviceInterest: formData.serviceInterest,
      contactPreference: formData.contactPreference,
      sourcePage: '/contact',
    });
    setIsSubmitting(false);
    setStep('success');
  };

  const handleWhatsAppDirect = () => {
    const lines = [
      `Hi Optimum Detailerz,`,
      `I'm ${formData.name || 'a car owner'} (${formData.mobile || 'Mumbai'}).`,
      `Interested in: ${formData.serviceInterest || 'Consultation'}`,
      formData.carModel ? `Car: ${formData.carModel}` : null,
      formData.carStatus ? `Condition: ${formData.carStatus}` : null,
      `Preferred contact: ${formData.contactPreference}`,
    ].filter(Boolean);
    window.open(
      `${whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#090A0B] text-[#F7F7F5]">
      {/* EDITORIAL HERO WITH STUDIO PHOTO */}
      <section className="relative w-full min-h-[54vh] flex items-end overflow-hidden pt-[var(--nav-offset)] pb-14 md:pb-20 border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/vendor/mercedes-e450-01.jpg"
            alt="Obsidian Black Mercedes-Benz E450 at Optimum Detailerz Chembur studio"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/75 to-[#090A0B]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/90 via-[#090A0B]/45 to-transparent" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                Contact · Chembur East, Mumbai
              </span>
            </div>

            <h1 className="font-display font-medium text-hero-editorial tracking-tight text-[#F7F7F5]">
              Visit our studio or talk to our team.
            </h1>

            <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.7] max-w-xl">
              Tell us what you drive and what you want to protect. We&apos;ll inspect your paint in Chembur and recommend only what fits your vehicle.
            </p>
          </div>
        </Container>
      </section>

      {/* INTERACTIVE 3-STEP BOOKING + DIRECT CHANNELS */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Clickable Contact Rows */}
            <div className="lg:col-span-5 space-y-4">
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 bg-[#151719] border border-white/10 hover:border-[#D99036]/60 rounded-[2px] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99036] mb-1">
                      WhatsApp
                    </span>
                    <span className="block font-display text-[18px] font-medium text-[#F7F7F5]">
                      {siteConfig.contact.phone}
                    </span>
                    <span className="block text-[13px] text-[#A7A7A7] mt-1">
                      Share car photos or get an estimate quickly
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] transition-colors flex-shrink-0" />
              </a>

              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="group flex items-center justify-between p-6 bg-[#151719] border border-white/10 hover:border-[#D99036]/60 rounded-[2px] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#D99036] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99036] mb-1">
                      Call Studio
                    </span>
                    <span className="block font-display text-[18px] font-medium text-[#F7F7F5]">
                      {siteConfig.contact.phone}
                    </span>
                    <span className="block text-[13px] text-[#A7A7A7] mt-1">
                      Speak directly with our Chembur detailing desk
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] transition-colors flex-shrink-0" />
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center justify-between p-6 bg-[#151719] border border-white/10 hover:border-[#D99036]/60 rounded-[2px] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#D99036] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99036] mb-1">
                      Email
                    </span>
                    <span className="block font-display text-[17px] font-medium text-[#F7F7F5] break-all">
                      {siteConfig.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] transition-colors flex-shrink-0" />
              </a>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 bg-[#151719] border border-white/10 hover:border-[#D99036]/60 rounded-[2px] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#D99036] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99036] mb-1">
                      Studio Location
                    </span>
                    <span className="block text-[15px] text-[#F7F7F5] leading-relaxed">
                      {siteConfig.location.address}, {siteConfig.location.area}, {siteConfig.location.city} {siteConfig.location.pincode}
                    </span>
                    <span className="inline-block text-[12px] font-semibold text-[#D99036] mt-2">
                      Open Directions in Google Maps
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] transition-colors flex-shrink-0" />
              </a>
            </div>

            {/* Right: 3-Step Interactive Consultation Flow (matches popup UX) */}
            <div className="lg:col-span-7 bg-[#151719] border border-white/10 rounded-[2px] p-7 md:p-10">
              {step !== 'success' && (
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[#D99036]">
                    0{step} / 03
                  </span>
                  <div className="flex-1 h-[1px] bg-white/10 relative">
                    <div
                      className="absolute left-0 top-0 h-full bg-[#D99036] transition-all duration-300"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* STEP 01 */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-[28px] md:text-[34px] text-[#F7F7F5] leading-tight mb-2">
                    What does your car need?
                  </h2>
                  <p className="text-[14px] text-[#A7A7A7] font-light mb-7">
                    Choose what you&apos;re considering. Not sure? We&apos;ll help you decide after inspecting the paint.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {SERVICES.map((srv, idx) => {
                      const isSelected = formData.serviceInterest === srv.id;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => updateForm('serviceInterest', srv.id)}
                          className={`p-5 text-left rounded-[2px] border transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#D99036]/10 border-[#D99036]'
                              : 'bg-[#090A0B] border-white/10 hover:border-white/30'
                          }`}
                        >
                          <span className="block text-[10px] font-mono tracking-[0.2em] text-[#D99036] mb-1.5">
                            0{idx + 1}
                          </span>
                          <span className="block font-display text-[17px] font-medium text-[#F7F7F5]">
                            {srv.label}
                          </span>
                          <span className="block text-[12px] text-[#A7A7A7] mt-1">
                            {srv.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={!formData.serviceInterest}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center justify-center gap-2 px-8 h-[50px] bg-[#D99036] hover:bg-[#BD762D] disabled:opacity-40 disabled:pointer-events-none text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 02 */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-[28px] md:text-[34px] text-[#F7F7F5] leading-tight mb-2">
                      Tell us about your car.
                    </h2>
                    <p className="text-[14px] text-[#A7A7A7] font-light">
                      This helps us prepare the right inspection and options for your visit.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="step-car" className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7A7A7] mb-2">
                      Vehicle Make &amp; Model
                    </label>
                    <input
                      id="step-car"
                      type="text"
                      value={formData.carModel}
                      onChange={(e) => updateForm('carModel', e.target.value)}
                      placeholder="e.g. BMW X5, Range Rover Defender, Tata Harrier"
                      className="w-full h-12 px-4 bg-[#090A0B] border border-white/15 focus:border-[#D99036] rounded-[2px] text-[15px] text-[#F7F7F5] placeholder:text-[#A7A7A7]/50 focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7A7A7] mb-2">
                      Current Condition
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CAR_STATUSES.map((status) => {
                        const active = formData.carStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => updateForm('carStatus', status)}
                            className={`px-4 py-3 text-left text-[13px] rounded-[2px] border transition-colors ${
                              active
                                ? 'bg-[#D99036]/10 border-[#D99036] text-[#F7F7F5]'
                                : 'bg-[#090A0B] border-white/10 text-[#A7A7A7] hover:border-white/30'
                            }`}
                          >
                            {status}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 px-5 h-[48px] border border-white/15 hover:border-white/35 text-[#A7A7A7] hover:text-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.16em] rounded-full transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={!formData.carModel.trim()}
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-8 h-[48px] bg-[#D99036] hover:bg-[#BD762D] disabled:opacity-40 disabled:pointer-events-none text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 03 */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-display text-[28px] md:text-[34px] text-[#F7F7F5] leading-tight mb-2">
                      How should we reach you?
                    </h2>
                    <p className="text-[14px] text-[#A7A7A7] font-light">
                      Share your details and send directly to our WhatsApp desk.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="step-name" className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7A7A7] mb-2">
                        Your Name
                      </label>
                      <input
                        id="step-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => updateForm('name', e.target.value)}
                        placeholder="Full name"
                        className="w-full h-12 px-4 bg-[#090A0B] border border-white/15 focus:border-[#D99036] rounded-[2px] text-[15px] text-[#F7F7F5] placeholder:text-[#A7A7A7]/50 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="step-mobile" className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7A7A7] mb-2">
                        Mobile Number
                      </label>
                      <input
                        id="step-mobile"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => updateForm('mobile', e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full h-12 px-4 bg-[#090A0B] border border-white/15 focus:border-[#D99036] rounded-[2px] text-[15px] text-[#F7F7F5] placeholder:text-[#A7A7A7]/50 focus:outline-none"
                      />
                      {phoneError && (
                        <p className="text-[12px] text-[#D99036] mt-1.5">{phoneError}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7A7A7] mb-2">
                      Preferred Contact Method
                    </span>
                    <div className="flex gap-3">
                      {(['WhatsApp', 'Phone Call'] as const).map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => updateForm('contactPreference', pref)}
                          className={`px-5 h-11 rounded-[2px] border text-[13px] transition-colors ${
                            formData.contactPreference === pref
                              ? 'bg-[#D99036]/10 border-[#D99036] text-[#F7F7F5]'
                              : 'bg-[#090A0B] border-white/10 text-[#A7A7A7] hover:border-white/30'
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 h-[48px] border border-white/15 hover:border-white/35 text-[#A7A7A7] hover:text-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.16em] rounded-full transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-8 h-[48px] bg-[#D99036] hover:bg-[#BD762D] disabled:opacity-50 text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                    >
                      {isSubmitting ? 'Saving...' : 'Review & Send'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* SUCCESS */}
              {step === 'success' && (
                <div className="space-y-6 py-4">
                  <div className="flex items-center gap-3 text-[#D99036]">
                    <CheckCircle2 className="w-6 h-6" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.24em]">
                      Ready to Send
                    </span>
                  </div>
                  <h2 className="font-display text-[28px] md:text-[34px] text-[#F7F7F5] leading-tight">
                    Send your enquiry to our Chembur studio.
                  </h2>
                  <p className="text-[15px] text-[#A7A7A7] font-light leading-relaxed">
                    Your details for <strong className="text-[#F7F7F5]">{formData.carModel}</strong> ({formData.serviceInterest}) are ready. Tap below to open WhatsApp with everything pre-filled.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="inline-flex items-center gap-2.5 px-8 h-[52px] bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Open WhatsApp Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setFormData(INITIAL_DATA);
                      }}
                      className="px-6 h-[52px] border border-white/15 hover:border-white/35 text-[#A7A7A7] hover:text-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.16em] rounded-full transition-colors"
                    >
                      Start Another Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* DARK STUDIO MAP + DIRECTIONS */}
      <section className="py-16 md:py-24 bg-[#151719]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-4 bg-[#090A0B] border border-white/10 rounded-[2px] p-7 md:p-9 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D99036] block">
                  Directions
                </span>
                <h2 className="font-display font-medium text-[28px] md:text-[34px] leading-tight text-[#F7F7F5]">
                  Find us in Chembur East.
                </h2>
                <p className="text-[14px] md:text-[15px] text-[#A7A7A7] font-light leading-relaxed">
                  {siteConfig.location.address}, {siteConfig.location.area}, {siteConfig.location.city} {siteConfig.location.pincode}.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="text-[13px] text-[#A7A7A7]">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0EEE8]/70 mb-1">
                    Landmark
                  </span>
                  Adjacent to Mysore Colony, RCF Road · Easy access from Eastern Freeway
                </div>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full h-12 bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                >
                  Open in Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 relative min-h-[340px] md:min-h-[420px] rounded-[2px] overflow-hidden border border-white/10 bg-[#090A0B]">
              <iframe
                title="Optimum Detailerz Chembur East Studio Map"
                src="https://maps.google.com/maps?q=Optimum%20Detailerz%20Chembur%20Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[340px] md:min-h-[420px] border-0 invert-[92%] hue-rotate-180 contrast-[95%] brightness-[92%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
