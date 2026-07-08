import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/gearboxes';

interface ProductCategoriesProps {
  t?: any;
}

export const ProductCategories: React.FC<ProductCategoriesProps> = ({ t }) => {
  const navigate = useNavigate();

  const categories = [
    {
      name: 'Spiral Bevel Gear',
      description: 'High-precision spiral bevel gears for heavy-duty applications',
      image: HERO_BANNER_IMAGE,
      path: '/products/spiral-bevel',
    },
    {
      name: 'Gearbox for Cement Industry',
      description: 'Robust gearboxes designed for cement plant operations',
      image: HERO_BANNER_IMAGE,
      path: '/products/cement',
    },
    {
      name: 'Gearbox for Metallurgical Industry',
      description: 'High-performance gearboxes for steel and metallurgical plants',
      image: HERO_BANNER_IMAGE,
      path: '/products/metallurgical',
    },
    {
      name: 'Gearbox for Rubber & Plastic Industry',
      description: 'Specialized gearboxes for rubber and plastics processing',
      image: HERO_BANNER_IMAGE,
      path: '/products/rubber-plastic',
    },
    {
      name: 'Gearbox for Other Applications',
      description: 'Versatile gearboxes for various industrial applications',
      image: HERO_BANNER_IMAGE,
      path: '/products/other',
    },
    {
      name: 'Couplings',
      description: 'High-quality couplings for power transmission systems',
      image: HERO_BANNER_IMAGE,
      path: '/products/couplings',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-12 text-center">
          Our Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => navigate(category.path)}
            >
              {/* Product Image - 60% of card height */}
              <div className="h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0B2545] mb-2">
                  {category.name}
                </h3>
                <p className="text-[#4A5568] mb-4 text-sm leading-relaxed">
                  {category.description}
                </p>
                <button className="flex items-center gap-2 text-[#E8630A] font-semibold text-sm group-hover:gap-3 transition-all">
                  View More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
