/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TranslationDictionary } from '../types';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';

interface ContactPageProps {
  t: TranslationDictionary;
}

export default function ContactPage({ t }: ContactPageProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    company: '',
    country: '',
    email: '',
    phone: '',
    productInterest: '',
    message: '',
  });

  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Replace with your form handler (Formspree, Netlify Forms, etc.)
    // Example Formspree integration:
    // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData),
    // });

    console.log('Form submitted:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({
        name: '',
        company: '',
        country: '',
        email: '',
        phone: '',
        productInterest: '',
        message: '',
      });
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Get in touch with our team for inquiries, quotes, or technical support
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Headquarters */}
            <div>
              <h3 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#E8630A]" />
                Headquarters
              </h3>
              <div className="text-[#4A5568] text-sm space-y-2">
                <p className="font-semibold">Nanjing, China</p>
                <p>Qinyin Avenue 168</p>
                <p>Lishui Development Zone</p>
                <p>Nanjing, Jiangsu Province</p>
                <p>P.R. of China</p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <h3 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#E8630A]" />
                Phone
              </h3>
              <a
                href="tel:+86-025-57424190"
                className="text-[#E8630A] hover:text-[#0B2545] font-semibold text-sm"
              >
                +86-025-57424190
              </a>
              <p className="text-[#4A5568] text-xs mt-2">Available: Mon-Fri, 8 AM - 6 PM CST</p>
              <p className="text-xs text-slate-400 mt-1">Fax: 025-57424190 {/* TODO: confirm with client - fax same as phone may be copy-paste error on old site */}</p>
            </div>

            {/* Email */}
            <div>
              <h3 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#E8630A]" />
                Email
              </h3>
              <a
                href="mailto:adamzbj@126.com"
                className="text-[#E8630A] hover:text-[#0B2545] font-semibold text-sm break-all"
              >
                adamzbj@126.com
              </a>
              <p className="text-[#4A5568] text-xs mt-2">Response within 4 hours</p>
            </div>

            {/* WhatsApp & WeChat */}
            <div>
              <h3 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#E8630A]" />
                Instant Messaging
              </h3>
              <div className="flex flex-col gap-2 text-sm">
                <a
                  href="https://wa.me/8602556201155"
                  className="text-[#E8630A] hover:text-[#0B2545] font-semibold"
                >
                  WhatsApp
                </a>
                <p className="text-[#4A5568] text-xs">WeChat: TODO: Add WeChat ID</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-[#F7F8FA] rounded-lg p-8 border-2 border-slate-200"
            >
              {/* Success Message */}
              {submitted && (
                <div className="mb-6 p-4 bg-[#1B7A43]/10 border-l-4 border-[#1B7A43] rounded">
                  <div className="flex items-center gap-2">
                    <span className="text-[#1B7A43] font-semibold">
                      ✓ Thank you! We'll contact you shortly.
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                    placeholder="John Doe"
                  />
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                    placeholder="john@company.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                    placeholder="+86-025-56201155"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Country */}
                <div>
                  <label htmlFor="country" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Country *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                    placeholder="China"
                  />
                </div>

                {/* Product of Interest */}
                <div>
                  <label htmlFor="productInterest" className="block text-sm font-semibold text-[#0B2545] mb-2">
                    Product of Interest
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545]"
                  >
                    <option value="">Select a product...</option>
                    <option value="spiral-bevel">Spiral Bevel Gear</option>
                    <option value="cement">Cement Industry Gearbox</option>
                    <option value="metallurgical">Metallurgical Industry Gearbox</option>
                    <option value="rubber-plastic">Rubber & Plastic Gearbox</option>
                    <option value="couplings">Couplings</option>
                    <option value="custom">Custom Project</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-[#0B2545] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border-2 border-white rounded focus:outline-none focus:border-[#E8630A] bg-white text-[#0B2545] resize-none"
                  placeholder="Tell us about your gearbox needs..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#E8630A] hover:bg-[#d45709] disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-xs text-[#4A5568] mt-4 text-center">
                We'll respond within 4 business hours
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
