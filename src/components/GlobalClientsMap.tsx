import React, { useState } from 'react';
import { TranslationDictionary } from '../types';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

interface GlobalClientsMapProps {
  t: TranslationDictionary;
}

interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  lat: number;
  lng: number;
}

export const GlobalClientsMap: React.FC<GlobalClientsMapProps> = ({ t }) => {
  const [selectedLocation, setSelectedLocation] = useState<string>('factory');

  const locations: Location[] = [
    {
      id: 'factory',
      name: 'Main Factory',
      address: 'Qinyin Ave 168, Nanjing, Jiangsu Province, China',
      phone: '+86-025-56201155',
      email: 'adamzbj@126.com',
      hours: 'Monday - Friday: 8:00 AM - 6:00 PM',
      lat: 32.0603,
      lng: 118.7969,
    },
    {
      id: 'export',
      name: 'Export Office',
      address: 'Qinyin Ave 168, Nanjing, Jiangsu Province, China',
      phone: '+86-025-56201155',
      email: 'export@sinergy-gearing.com',
      hours: 'Monday - Friday: 8:00 AM - 6:00 PM',
      lat: 32.0603,
      lng: 118.7969,
    },
  ];

  const activeLocation = locations.find(l => l.id === selectedLocation) || locations[0];

  return (
    <section id="locations" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-12 text-center">
          Where to Find Us
        </h2>

        {/* Location Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => setSelectedLocation(location.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedLocation === location.id
                  ? 'bg-[#E8630A] text-white'
                  : 'bg-[#F7F8FA] text-[#0B2545] hover:bg-slate-200'
              }`}
            >
              {location.name}
            </button>
          ))}
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Half - Embedded Google Map */}
          <div className="h-[400px] lg:h-[500px] rounded-lg overflow-hidden border border-slate-200 shadow-sm">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3411.5!2d${activeLocation.lng}!3d${activeLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDAzJzQxLjEiTiAxMTjCsDQ3JzQ4LjkiRQ!5e0!3m2!1sen!2sus!4v1234567890`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>

          {/* Right Half - Contact Info */}
          <div className="bg-[#F7F8FA] rounded-lg p-8 border border-slate-200">
            <h3 className="text-2xl font-bold text-[#0B2545] mb-6">
              {activeLocation.name}
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#E8630A] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0B2545] font-medium mb-1">Address</p>
                  <p className="text-[#4A5568]">{activeLocation.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#E8630A] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0B2545] font-medium mb-1">Phone</p>
                  <a
                    href={`tel:${activeLocation.phone}`}
                    className="text-[#4A5568] hover:text-[#E8630A] transition-colors"
                  >
                    {activeLocation.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#E8630A] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0B2545] font-medium mb-1">Email</p>
                  <a
                    href={`mailto:${activeLocation.email}`}
                    className="text-[#4A5568] hover:text-[#E8630A] transition-colors"
                  >
                    {activeLocation.email}
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#E8630A] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0B2545] font-medium mb-1">Office Hours</p>
                  <p className="text-[#4A5568]">{activeLocation.hours}</p>
                </div>
              </div>
            </div>

            {/* Get Directions Button */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${activeLocation.lat},${activeLocation.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-[#E8630A] hover:bg-[#d45709] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
