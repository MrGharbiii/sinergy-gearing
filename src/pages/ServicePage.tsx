/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TranslationDictionary } from '../types';
import { Wrench, Zap, Shield, Headphones } from 'lucide-react';

interface ServicePageProps {
  t: TranslationDictionary;
}

export default function ServicePage({ t }: ServicePageProps) {
  const services = [
    {
      title: 'Engineering Consultation',
      icon: Wrench,
      description:
        'Expert technical support for gearbox selection, customization, and optimization',
      details: [
        '4-hour response time',
        'Custom ratio calculations',
        'Load analysis support',
        'Integration planning',
      ],
    },
    {
      title: 'Installation & Commissioning',
      icon: Zap,
      description:
        'Professional on-site installation, alignment, and testing services',
      details: [
        'On-site technician support',
        'Precision alignment',
        'Performance testing',
        'Operator training',
      ],
    },
    {
      title: 'Preventive Maintenance',
      icon: Shield,
      description:
        'Comprehensive maintenance programs to maximize uptime and extend equipment life',
      details: [
        'Scheduled oil analysis',
        'Bearing monitoring',
        'Thermal imaging',
        'Spare parts inventory',
      ],
    },
    {
      title: '24/7 Support',
      icon: Headphones,
      description:
        'Round-the-clock technical support for critical production environments',
      details: [
        'Emergency hotline',
        'Remote diagnostics',
        'Rapid parts delivery',
        'Field service available',
      ],
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Lifecycle Support
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Comprehensive service and support from selection through decommissioning
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="bg-[#F7F8FA] rounded-lg p-8 border-l-4 border-[#E8630A]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-[#E8630A]/10 rounded-lg">
                    <Icon className="w-6 h-6 text-[#E8630A]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B2545]">
                    {service.title}
                  </h3>
                </div>
                <p className="text-[#4A5568] mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.details.map((detail, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-[#4A5568]"
                    >
                      <span className="w-2 h-2 bg-[#E8630A] rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="bg-[#0B2545] text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
            Contact our team to discuss your specific support needs and create a
            customized service plan
          </p>
          <button className="btn-primary">Schedule Consultation</button>
        </div>
      </div>
    </section>
  );
}
