/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';

interface NewsPageProps {
  t: TranslationDictionary;
}

export default function NewsPage({ t }: NewsPageProps) {
  const articles = [
    {
      slug: 'cement-mill-upgrade',
      title: 'Case Study: Anhui Cement Mill Upgrade',
      excerpt: 'How Sinergy gearboxes improved kiln efficiency by 18%',
      date: '2024-06-15',
      category: 'Case Studies',
      image: 'TODO: Add image URL',
    },
    {
      slug: 'metallurgy-innovation',
      title: 'Metallurgical Plant Partnership Announcement',
      excerpt: 'New supply agreement with leading Shandong steel manufacturer',
      date: '2024-06-01',
      category: 'News',
      image: 'TODO: Add image URL',
    },
    {
      slug: 'marine-certification',
      title: 'DNV-GL Certification Achievement',
      excerpt: 'Sinergy gearboxes now approved for marine propulsion systems',
      date: '2024-05-18',
      category: 'Certifications',
      image: 'TODO: Add image URL',
    },
    {
      slug: 'engineering-support',
      title: 'Expanded 24/7 Engineering Support',
      excerpt: 'New multilingual support center launched for global customers',
      date: '2024-05-01',
      category: 'Company Updates',
      image: 'TODO: Add image URL',
    },
    {
      slug: 'rubber-industry-solution',
      title: 'Custom Solution for Rubber Processing',
      excerpt: 'Jiangsu processor achieves 35% downtime reduction',
      date: '2024-04-15',
      category: 'Case Studies',
      image: 'TODO: Add image URL',
    },
    {
      slug: 'marine-expansion',
      title: 'Singapore Marine Supply Agreement',
      excerpt: 'Establishing regional marine gearbox depot',
      date: '2024-04-01',
      category: 'News',
      image: 'TODO: Add image URL',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            News & Updates
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Latest updates, case studies, and company announcements
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              to={`/news/${article.slug}`}
              className="group bg-white border-2 border-slate-200 rounded-lg overflow-hidden hover:border-[#E8630A] transition-all duration-300 hover:shadow-lg"
            >
              {/* Image Placeholder */}
              <div className="w-full h-48 bg-[#F7F8FA] flex items-center justify-center border-b-2 border-slate-200 group-hover:bg-[#E8630A]/5 transition-colors">
                <span className="text-[#4A5568]">TODO: Article image</span>
              </div>

              <div className="p-6">
                {/* Category Badge */}
                <div className="inline-block mb-3">
                  <span className="text-xs font-semibold text-[#E8630A] bg-[#E8630A]/10 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-sm text-[#4A5568] mb-3">
                  <Calendar className="w-4 h-4" />
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#0B2545] mb-3 group-hover:text-[#E8630A] transition-colors">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-[#4A5568] mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                {/* Read More */}
                <div className="flex items-center gap-2 text-[#E8630A] font-semibold group-hover:gap-3 transition-all">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
