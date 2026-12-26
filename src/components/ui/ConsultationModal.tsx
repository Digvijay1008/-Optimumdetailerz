'use client';

import React, { useState, useEffect } from 'react';
import { useConsultation } from '../providers/ConsultationProvider';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { submitLeadToZoho } from '@/lib/leadTracking';

type Step = 1 | 2 | 3 | 'success';

interface FormData {
  serviceInterest: string;
  carModel: string;
  carStatus: string;
  name: string;
  mobile: string;
  contactPreference: string;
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
  { id: 'PPF', label: 'PAINT PROTECTION FILM', short: 'PPF' },
  { id: 'Ceramic', label: 'CERAMIC / GRAPHENE', short: 'PROTECTION' },
  { id: 'Correction', label: 'PAINT', short: 'CORRECTION' },
  { id: 'Detailing', label: 'DETAILING /', short: 'RESTORATION' },
  { id: 'Not Sure', label: 'NOT SURE', short: 'ADVISE ME' },
];

export function ConsultationModal() {
  const { isOpen, closeConsultation, initialService } = useConsultation();
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Pre-fill initial service
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...INITIAL_DATA,
        serviceInterest: initialService || '',
      }));
    }
  }, [isOpen, initialService]);

  if (!isOpen) return null;

  const handleClose = () => {
    setPhoneError('');
    closeConsultation();
    setTimeout(() => {
      setStep(1);
      setFormData(INITIAL_DATA);
    }, 300);
  };

  const goToStep = (nextStep: Step) => {
    setPhoneError('');
    setIsTransitioning(true);
    setTimeout(() => {
      setStep(nextStep);
      setIsTransitioning(false);
    }, 150);
  };

  const updateForm = (key: keyof FormData, value: string) => {
    if (key === 'mobile') setPhoneError('');
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneRegex = /^[0-9]{10}$/;
    const cleaned = formData.mobile.replace(/\s+/g, '');
    if (!phoneRegex.test(cleaned)) {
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
    });
    setIsSubmitting(false);
    goToStep('success');
  };

  const handleWhatsAppDirect = () => {
    // Pre-fill WhatsApp message
    const msg = `Hi Optimum Detailerz,\n\nI'm ${formData.name || 'a customer'}. I'm interested in ${formData.serviceInterest || 'your services'} for my ${formData.carStatus ? formData.carStatus.toLowerCase() : ''} ${formData.carModel || 'car'}.\n\nPlease get back to me.`;
    window.open(`https://wa.me/919795699699?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const renderProgress = () => {
    if (step === 'success') return null;
    return (
      <div className="flex items-center gap-4 mb-12">
        <span className="text-[11px] font-mono tracking-[0.2em] text-silver">0{step} / 03</span>
        <div className="flex-1 h-[1px] bg-white/10 relative">
          <div 
            className="absolute left-0 top-0 h-full bg-orange-brand transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12"
      role="dialog"
      aria-modal="true"
      aria-label="Consultation Form"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-obsidian/95 backdrop-blur-md" 
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-[900px] bg-carbon/90 border border-white/10 p-5 sm:p-10 md:p-16 flex flex-col max-h-[90dvh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-5 sm:mb-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-1">Optimum Detailerz</span>
            <span className="text-[12px] font-medium tracking-[0.1em] text-soft-white uppercase">Book a Consultation</span>
          </div>
          <button 
            onClick={handleClose}
            aria-label="Close consultation modal"
            className="text-silver hover:text-orange-brand transition-colors flex items-center justify-center sm:justify-start gap-2 group min-w-[44px] min-h-[44px]"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] hidden sm:block">Close</span>
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {renderProgress()}

        {/* Dynamic Steps Container */}
        <div className={`transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
          
          {/* STEP 01 */}
          {step === 1 && (
            <div className="flex flex-col">
              <h2 className="font-display text-[26px] sm:text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-2">What does your car need?</h2>
              <p className="text-silver text-[14px] md:text-[15px] font-light mb-6 sm:mb-10">Choose what you're considering. Not sure? We'll help you decide.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-10">
                {SERVICES.map((srv, idx) => {
                  const isSelected = formData.serviceInterest === srv.id;
                  return (
                    <button
                      key={srv.id}
                      onClick={() => updateForm('serviceInterest', srv.id)}
                      className={`relative flex flex-col p-4 sm:p-6 text-left border transition-all duration-300 group
                        ${isSelected 
                          ? 'bg-white/5 border-orange-brand/50 shadow-[0_0_20px_rgba(255,107,0,0.05)]' 
                          : 'bg-carbon/50 border-white/5 hover:bg-white/[0.03] hover:border-orange-brand/30'
                        }
                      `}
                    >
                      <span className="text-[10px] font-mono tracking-[0.2em] text-muted-silver mb-3">0{idx + 1}</span>
                      <span className={`text-[13px] font-bold tracking-[0.1em] leading-tight mb-1 ${isSelected ? 'text-soft-white' : 'text-silver group-hover:text-soft-white transition-colors'}`}>{srv.label}</span>
                      <span className={`text-[13px] font-bold tracking-[0.1em] leading-tight ${isSelected ? 'text-soft-white' : 'text-silver group-hover:text-soft-white transition-colors'}`}>{srv.short}</span>
                      
                      {isSelected && (
                        <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-gold-brand rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  disabled={!formData.serviceInterest}
                  onClick={() => goToStep(2)}
                  className="group inline-flex items-center justify-center gap-3 bg-white text-obsidian px-8 py-4 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-orange-brand hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 02 */}
          {step === 2 && (
            <div className="flex flex-col max-w-2xl">
              <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-2">Tell us about your car.</h2>
              <p className="text-silver text-[14px] md:text-[15px] font-light mb-10">Just enough to help us understand what we're working with.</p>
              
              <div className="flex flex-col gap-8 mb-10">
                <div className="flex flex-col gap-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver">Car / Model</label>
                  <input 
                    type="text"
                    placeholder="e.g. BMW M340i"
                    value={formData.carModel}
                    onChange={(e) => updateForm('carModel', e.target.value)}
                    className="w-full bg-carbon/50 border border-white/10 px-5 py-4 text-[16px] text-soft-white placeholder:text-white/20 focus:outline-none focus:border-orange-brand/50 transition-colors rounded-none"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver">Status</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['New Car', 'Existing Car'].map(status => (
                      <button
                        key={status}
                        onClick={() => updateForm('carStatus', status)}
                        className={`py-4 text-[12px] font-bold uppercase tracking-[0.1em] border transition-all duration-300
                          ${formData.carStatus === status 
                            ? 'bg-white/5 border-orange-brand/50 text-soft-white' 
                            : 'bg-carbon/50 border-white/5 text-silver hover:bg-white/[0.03] hover:border-orange-brand/30'
                          }
                        `}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center gap-3">
                <button 
                  onClick={() => goToStep(1)}
                  className="group flex items-center gap-2 min-h-[44px] px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-silver hover:text-soft-white transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  Back
                </button>
                <button
                  disabled={!formData.carModel || !formData.carStatus}
                  onClick={() => goToStep(3)}
                  className="group inline-flex items-center justify-center gap-3 bg-white text-obsidian px-8 py-4 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-orange-brand hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 03 */}
          {step === 3 && (
            <div className="flex flex-col max-w-2xl">
              <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-2">How should we reach you?</h2>
              <p className="text-silver text-[14px] md:text-[15px] font-light mb-10">We'll get back to you shortly to discuss your {formData.carModel}.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 mb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-3">
                    <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver">Your Name</label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => updateForm('name', e.target.value)}
                      className="w-full bg-carbon/50 border border-white/10 px-5 py-4 text-[16px] text-soft-white focus:outline-none focus:border-orange-brand/50 transition-colors rounded-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver">Mobile Number</label>
                    <input 
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      placeholder="10-digit number"
                      value={formData.mobile}
                      onChange={(e) => updateForm('mobile', e.target.value)}
                      className="w-full bg-carbon/50 border border-white/10 px-5 py-4 text-[16px] text-soft-white focus:outline-none focus:border-orange-brand/60 transition-colors rounded-[2px]"
                    />
                    {phoneError && (
                      <p className="text-[12px] text-orange-brand font-medium">{phoneError}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-4">
                  <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver">Preferred Contact</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['WhatsApp', 'Phone Call'].map(pref => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => updateForm('contactPreference', pref)}
                        className={`py-4 text-[12px] font-bold uppercase tracking-[0.1em] border transition-all duration-300
                          ${formData.contactPreference === pref 
                            ? 'bg-white/5 border-orange-brand/50 text-soft-white' 
                            : 'bg-carbon/50 border-white/5 text-silver hover:bg-white/[0.03] hover:border-orange-brand/30'
                          }
                        `}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-3 mt-4 sm:mt-6">
                  <button 
                    type="button"
                    onClick={() => goToStep(2)}
                    className="group flex items-center gap-2 min-h-[44px] px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-silver hover:text-soft-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!formData.name || !formData.mobile || isSubmitting}
                    className="group inline-flex items-center justify-center gap-2.5 bg-white text-obsidian px-6 sm:px-8 h-12 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-orange-brand hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Saving...' : 'Request Consultation'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* SUCCESS STATE */}
          {step === 'success' && (
            <div className="flex flex-col items-center text-center py-12 max-w-xl mx-auto">
              <div className="w-16 h-16 border border-orange-brand/40 bg-orange-brand/10 rounded-full flex items-center justify-center mb-8">
                <div className="w-2.5 h-2.5 bg-gold-brand rounded-full" />
              </div>
              
              <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">Request Received</h2>
              <h3 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-6">You're all set, {formData.name.split(' ')[0]}.</h3>
              
              <p className="text-silver text-[15px] font-light leading-relaxed mb-12">
                We've received the details for your {formData.carModel}. Our team will get in touch shortly to understand exactly what your car needs.
              </p>

              <button
                onClick={handleWhatsAppDirect}
                className="group inline-flex items-center justify-center gap-3 bg-white text-obsidian px-8 py-4 rounded-full text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#25D366] hover:text-white transition-all duration-300 w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:text-white transition-colors" />
                Continue on WhatsApp
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-silver mt-12">
                Chembur · Mumbai
              </p>
            </div>
          )}

        </div>

        {/* Global Escape Hatch */}
        {step !== 'success' && (
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <span className="text-[13px] text-silver font-light">Prefer talking directly?</span>
            <button 
              onClick={() => window.open('https://wa.me/919795699699', '_blank')}
              className="min-h-[44px] text-[11px] font-bold uppercase tracking-[0.15em] text-[#D99036] hover:text-soft-white transition-colors flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              WhatsApp Optimum <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
