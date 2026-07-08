/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { Wrench, Package2, Zap, Gauge } from 'lucide-react';

interface ProductsPageProps {
  t: TranslationDictionary;
}

export default function ProductsPage({ t }: ProductsPageProps) {
  const { category } = useParams<{ category?: string }>();

  // Product categories structure
  const categories = [
    {
      id: 'hardened-tooth',
      name: 'Hardened-Tooth Gearboxes',
      icon: Wrench,
      description: 'Industrial-grade hardened-tooth reducers for heavy-duty applications',
      specs: ['AGMA 12 Rating', 'DIN 3990', '500kW+', 'Custom ratios'],
    },
    {
      id: 'helical',
      name: 'Helical Series',
      icon: Package2,
      description: 'Compact helical gears for cement mills and metallurgical plants',
      specs: ['Compact design', 'High efficiency', 'Low noise', 'Wide ratio range'],
    },
    {
      id: 'cylindrical',
      name: 'Cylindrical Gearboxes',
      icon: Zap,
      description: 'Robust cylindrical reducers for marine and rubber processing',
      specs: ['Proven reliability', 'Marine certified', 'DNV-GL approved', 'Customizable'],
    },
    {
      id: 'bevel',
      name: 'Bevel Gearboxes',
      icon: Gauge,
      description: 'Angle-drive bevel systems for specialized industrial equipment',
      specs: ['90-degree output', 'Compact footprint', 'High torque', 'ISO certified'],
    },
  ];

  const selectedCategory = category
    ? categories.find((c) => c.id === category)
    : null;

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Product Lineup
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Comprehensive gearbox solutions for cement, metallurgy, marine, and rubber industries
          </p>
        </div>

        {selectedCategory ? (
          // Category Detail View
          <div className="bg-white rounded-lg border-2 border-[#E8630A] p-8 md:p-12">
            <button
              onClick={() => window.history.back()}
              className="text-[#E8630A] hover:text-[#0B2545] font-semibold mb-6 flex items-center gap-2"
            >
              ← Back to Products
            </button>
            <div className="flex items-start gap-6 mb-8">
              {React.createElement(selectedCategory.icon, {
                className: 'w-12 h-12 text-[#E8630A] flex-shrink-0',
              })}
              <div>
                <h2 className="text-3xl font-bold text-[#0B2545] mb-2">
                  {selectedCategory.name}
                </h2>
                <p className="text-[#4A5568] text-lg">
                  {selectedCategory.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {selectedCategory.specs.map((spec, i) => (
                <div
                  key={i}
                  className="bg-[#F7F8FA] p-4 rounded text-center text-[#0B2545] font-semibold text-sm"
                >
                  {spec}
                </div>
              ))}
            </div>

            <p className="text-[#4A5568] mb-6 leading-relaxed">
              TODO: Add detailed specifications, technical drawings, case studies, and
              customization options for {selectedCategory.name}
            </p>

            <button className="btn-primary">
              Request Technical Specifications
            </button>
          </div>
        ) : (
          // Category Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <div
                  key={cat.id}
                  className="bg-white border-2 border-slate-200 rounded-lg p-6 hover:border-[#E8630A] transition-all duration-300 cursor-pointer hover:shadow-lg"
                  onClick={() =>
                    window.history.pushState(null, '', `/products/${cat.id}`)
                  }
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#E8630A]/10 rounded-lg">
                      <IconComponent className="w-6 h-6 text-[#E8630A]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B2545]">
                      {cat.name}
                    </h3>
                  </div>
                  <p className="text-[#4A5568] mb-4">{cat.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.specs.slice(0, 2).map((spec, i) => (
                      <span
                        key={i}
                        className="text-xs bg-[#F7F8FA] text-[#0B2545] px-2 py-1 rounded"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
