'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, MessageSquare } from 'lucide-react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    interestedIn: '',
    message: ''
  });

  const [errors, setErrors] = useState<{
    fullName?: string;
    phoneNumber?: string;
    interestedIn?: string;
  }>({});

  const [submitted, setSubmitted] = useState(false);

  const options = [
    "Membership",
    "Aerobics",
    "Child Care",
    "CrossFit",
    "Cycling",
    "Kickboxing",
    "Personal Training",
    "Weight Training",
    "Yoga Classes",
    "Youth Classes",
    "Zumba",
    "Bodybuilding",
    "Weight Loss",
    "Strength Training"
  ];

  const validate = () => {
    const newErrors: { fullName?: string; phoneNumber?: string; interestedIn?: string } = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
    }

    if (!formData.interestedIn) {
      newErrors.interestedIn = 'Please select what you are interested in.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    // Construct formatted WhatsApp Message
    const textMsg = 
      `Hi Satkar Fitness Club,\n` +
      `I would like to enquire about your services.\n\n` +
      `• Name: ${formData.fullName.trim()}\n` +
      `• Phone: ${formData.phoneNumber.trim()}\n` +
      `• Interested In: ${formData.interestedIn}\n` +
      (formData.message.trim() ? `• Message: ${formData.message.trim()}` : '');

    const encoded = encodeURIComponent(textMsg);
    const whatsappUrl = `https://wa.me/${SATKAR_DATA.whatsappNumber}?text=${encoded}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setFormData({
      fullName: '',
      phoneNumber: '',
      interestedIn: '',
      message: ''
    });
    setErrors({});
  };

  return (
    <section id="enquire" className="py-24 bg-bgDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>DIRECT ENQUIRY</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
              SEND US AN <span className="text-accentLime">ENQUIRY.</span>
            </h2>
            <p className="text-sm text-textMuted mt-3">
              Fill out the form below to connect instantly with Satkar Fitness Club via WhatsApp.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-cardDark p-8 sm:p-10 rounded-2xl border border-white/15 shadow-2xl relative">
            {submitted && (
              <div className="mb-8 p-4 rounded-xl bg-accentLime/10 border border-accentLime/40 flex items-start space-x-3 text-accentLime animate-fadeIn">
                <CheckCircle2 size={24} className="flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="font-bold block text-white">Enquiry Prepared!</strong>
                  Opening WhatsApp to send your request directly to Satkar Fitness Club staff.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block font-heading text-xs uppercase font-bold text-white mb-2">
                  Full Name <span className="text-accentLime">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Rahul Kumar"
                  className={`w-full bg-secondaryDark border ${
                    errors.fullName ? 'border-red-500' : 'border-white/15 focus:border-accentLime'
                  } rounded-lg px-4 py-3.5 text-white placeholder-textMuted/60 text-sm focus:outline-none transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle size={14} />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phoneNumber" className="block font-heading text-xs uppercase font-bold text-white mb-2">
                  Mobile Phone Number <span className="text-accentLime">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="10-digit mobile number (e.g. 9876543210)"
                    maxLength={10}
                    className={`w-full bg-secondaryDark border ${
                      errors.phoneNumber ? 'border-red-500' : 'border-white/15 focus:border-accentLime'
                    } rounded-lg px-4 py-3.5 text-white placeholder-textMuted/60 text-sm focus:outline-none transition-colors`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle size={14} />
                    <span>{errors.phoneNumber}</span>
                  </p>
                )}
              </div>

              {/* Interested In Dropdown */}
              <div>
                <label htmlFor="interestedIn" className="block font-heading text-xs uppercase font-bold text-white mb-2">
                  Interested In <span className="text-accentLime">*</span>
                </label>
                <select
                  id="interestedIn"
                  value={formData.interestedIn}
                  onChange={(e) => setFormData({ ...formData, interestedIn: e.target.value })}
                  className={`w-full bg-secondaryDark border ${
                    errors.interestedIn ? 'border-red-500' : 'border-white/15 focus:border-accentLime'
                  } rounded-lg px-4 py-3.5 text-white text-sm focus:outline-none transition-colors appearance-none cursor-pointer`}
                >
                  <option value="" disabled>Select a Service / Goal</option>
                  {options.map((opt) => (
                    <option key={opt} value={opt} className="bg-cardDark text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.interestedIn && (
                  <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle size={14} />
                    <span>{errors.interestedIn}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-heading text-xs uppercase font-bold text-white mb-2">
                  Additional Message (Optional)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share any specific questions or preferred workout timings..."
                  className="w-full bg-secondaryDark border border-white/15 rounded-lg px-4 py-3.5 text-white placeholder-textMuted/60 text-sm focus:outline-none focus:border-accentLime transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase py-4 rounded-lg hover:bg-accentLime/90 transition-all glow-accent cursor-pointer"
              >
                <MessageSquare size={18} />
                <span>SEND WHATSAPP ENQUIRY NOW</span>
              </button>

              <p className="text-[11px] text-center text-textMuted">
                Clicking send will format your details and connect you directly with Satkar Fitness Club via WhatsApp.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
