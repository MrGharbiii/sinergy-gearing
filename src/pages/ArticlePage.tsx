/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';

interface ArticlePageProps {
  t: TranslationDictionary;
}

// Article content database
const articleDatabase: Record<
  string,
  {
    title: string;
    date: string;
    author: string;
    category: string;
    content: string;
  }
> = {
  'cement-mill-upgrade': {
    title: 'Case Study: Anhui Cement Mill Upgrade',
    date: '2024-06-15',
    author: 'Engineering Team',
    category: 'Case Studies',
    content: `TODO: Add full article content for Anhui Cement Mill case study including:
- Customer background and challenges
- Sinergy solution implemented
- Technical specifications and customizations
- Performance results and metrics
- Customer testimonial
- Installation photos
    `,
  },
  'metallurgy-innovation': {
    title: 'Metallurgical Plant Partnership Announcement',
    date: '2024-06-01',
    author: 'Business Development',
    category: 'News',
    content: `TODO: Add full article content for Shandong partnership including:
- Partnership details and scope
- Company background
- Product specifications
- Expected volume and timeline
- Regional impact and employment
    `,
  },
  'marine-certification': {
    title: 'DNV-GL Certification Achievement',
    date: '2024-05-18',
    author: 'Compliance Team',
    category: 'Certifications',
    content: `TODO: Add full article content for DNV-GL certification including:
- Certification process and requirements
- Gearbox models certified
- Marine industry applications
- Compliance standards met
- Customer benefits and approvals
    `,
  },
  'engineering-support': {
    title: 'Expanded 24/7 Engineering Support',
    date: '2024-05-01',
    author: 'Operations',
    category: 'Company Updates',
    content: `TODO: Add full article content for support center including:
- Support center capabilities
- Language support offered
- Response time guarantees
- Technical expertise areas
- Contact information and channels
    `,
  },
  'rubber-industry-solution': {
    title: 'Custom Solution for Rubber Processing',
    date: '2024-04-15',
    author: 'Engineering Team',
    category: 'Case Studies',
    content: `TODO: Add full article content for rubber processing case study including:
- Customer application details
- Performance challenges addressed
- Custom gearbox design
- Implementation results
- Performance metrics achieved
    `,
  },
  'marine-expansion': {
    title: 'Singapore Marine Supply Agreement',
    date: '2024-04-01',
    author: 'Regional Sales',
    category: 'News',
    content: `TODO: Add full article content for Singapore expansion including:
- Regional expansion strategy
- Marine industry focus
- Warehouse and support setup
- Distribution network
- Long-term vision for SE Asia
    `,
  },
};

export default function ArticlePage({ t }: ArticlePageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const article = slug ? articleDatabase[slug] : null;

  if (!article) {
    return (
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-[#0B2545] mb-4">
            Article Not Found
          </h1>
          <Link to="/news" className="text-[#E8630A] hover:text-[#0B2545] font-semibold">
            ← Back to News
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-max max-w-3xl">
        {/* Back Link */}
        <Link
          to="/news"
          className="inline-flex items-center gap-2 text-[#E8630A] hover:text-[#0B2545] font-semibold mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to News
        </Link>

        {/* Hero Image Placeholder */}
        <div className="w-full h-96 bg-[#F7F8FA] rounded-lg flex items-center justify-center border-2 border-slate-200 mb-12">
          <span className="text-[#4A5568]">TODO: Article hero image</span>
        </div>

        {/* Article Header */}
        <div className="mb-8">
          {/* Category Badge */}
          <div className="inline-block mb-4">
            <span className="text-xs font-semibold text-[#E8630A] bg-[#E8630A]/10 px-3 py-1 rounded-full">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-6">
            {article.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-6 text-[#4A5568] mb-8 pb-8 border-b-2 border-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#E8630A]" />
              {new Date(article.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#E8630A]" />
              {article.author}
            </div>
            <button className="flex items-center gap-2 text-[#E8630A] hover:text-[#0B2545] font-semibold ml-auto">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none text-[#4A5568] leading-relaxed mb-12">
          <p className="whitespace-pre-wrap">{article.content}</p>
        </div>

        {/* CTA Section */}
        <div className="bg-[#F7F8FA] rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-[#0B2545] mb-4">
            Interested in Our Solutions?
          </h2>
          <p className="text-[#4A5568] mb-6 max-w-2xl mx-auto">
            Contact our engineering team to discuss how Sinergy can address your
            industrial gearbox needs
          </p>
          <button className="btn-primary">Get in Touch</button>
        </div>
      </div>
    </section>
  );
}
