/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TranslationDictionary } from '../types';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface LocationsPageProps {
  t: TranslationDictionary;
}

export default function LocationsPage({ t }: LocationsPageProps) {
  const locations = [
    {
      name: 'Headquarters',
      city: 'Nanjing',
      country: 'China',
      address: 'Qinyin Avenue 168, Lishui Development Zone',
      phone: '+86-025-56201155',
      email: 'adamzbj@126.com',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM CST',
      timezone: 'China Standard Time (CST)',
      fax: 'TODO: Add fax',
    },
    {
      name: 'Europe Regional Office',
      city: 'TODO: Add city',
      country: 'TODO: Add country',
      address: 'TODO: Add address',
      phone: 'TODO: Add phone',
      email: 'TODO: Add email',
      hours: 'TODO: Add hours',
      timezone: 'Central European Time (CET)',
      fax: 'TODO: Add fax',
    },
    {
      name: 'Southeast Asia Regional Office',
      city: 'Singapore',
      country: 'Singapore',
      address: 'TODO: Add address',
      phone: 'TODO: Add phone',
      email: 'TODO: Add email',
      hours: 'TODO: Add hours',
      timezone: 'Singapore Standard Time (SGT)',
      fax: 'TODO: Add fax',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Global Locations
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Find the Sinergy office nearest you for technical support and sales
          </p>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-96 bg-[#F7F8FA] rounded-lg flex items-center justify-center border-2 border-slate-200 mb-16">
          <span className="text-[#4A5568]">TODO: Embed interactive world map with office locations</span>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, i) => (
            <div
              key={i}
              className="bg-white border-2 border-slate-200 rounded-lg p-8 hover:border-[#E8630A] transition-colors"
            >
              {/* Header */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#0B2545] mb-2">
                  {location.name}
                </h3>
                <p className="text-[#4A5568] font-semibold">
                  {location.city}, {location.country}
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-4 mb-6 pb-6 border-b-2 border-slate-200">
                {/* Address */}
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-[#E8630A] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#4A5568]">{location.address}</div>
                </div>

                {/* Phone */}
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-[#E8630A] flex-shrink-0" />
                  <a
                    href={`tel:${location.phone.replace(/\s+/g, '')}`}
                    className="text-sm text-[#E8630A] hover:text-[#0B2545] font-semibold"
                  >
                    {location.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-[#E8630A] flex-shrink-0" />
                  <a
                    href={`mailto:${location.email}`}
                    className="text-sm text-[#E8630A] hover:text-[#0B2545] font-semibold break-all"
                  >
                    {location.email}
                  </a>
                </div>
              </div>

              {/* Hours & Timezone */}
              <div className="flex gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#E8630A] flex-shrink-0" />
                <div className="text-sm text-[#4A5568]">
                  <div>{location.hours}</div>
                  <div className="text-xs text-[#4A5568]/70 mt-1">
                    {location.timezone}
                  </div>
                </div>
              </div>

              {/* Contact Button */}
              <button className="w-full btn-primary text-sm py-2">
                Get Directions
              </button>
            </div>
          ))}
        </div>

        {/* Quick Contact */}
        <div className="mt-16 bg-[#0B2545] text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h2>
          <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
            Call our 24/7 support hotline or use the contact form to reach our team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+86-025-56201155"
              className="btn-primary"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/8602556201155"
              className="btn-outline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
