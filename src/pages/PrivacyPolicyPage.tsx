import React from 'react';
import { TranslationDictionary } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface PrivacyPolicyPageProps {
  t: TranslationDictionary;
}

export default function PrivacyPolicyPage({ t }: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLang="en" onLangChange={() => {}} t={t} />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-[#0B2545] mb-8">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-sm text-slate-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">1. Introduction</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              Nanjing Sinergy Gearing Technology Co., Ltd. ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website sinergy-gearing.com.
            </p>
            <p className="text-[#4A5568] leading-relaxed">
              <strong>TODO:</strong> This is template legal text and requires review by legal counsel to ensure compliance with applicable privacy laws, including GDPR for EU visitors.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">2. Information We Collect</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              We collect information you provide directly to us, such as when you:
            </p>
            <ul className="list-disc pl-6 text-[#4A5568] leading-relaxed mb-4">
              <li>Fill out our contact forms or request a quote</li>
              <li>Subscribe to our newsletter</li>
              <li>Communicate with us via email or phone</li>
              <li>Create an account on our website</li>
            </ul>
            <p className="text-[#4A5568] leading-relaxed">
              This information may include: name, company name, email address, phone number, country, and technical specifications related to your gearbox requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">3. How We Use Your Information</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-[#4A5568] leading-relaxed mb-4">
              <li>Process your requests and provide engineering consultations</li>
              <li>Send you technical specifications and quotations</li>
              <li>Communicate with you about our products and services</li>
              <li>Improve our website and customer experience</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">4. Information Sharing</h2>
            <p className="text-[#4A5568] leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law. We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-[#4A5568] leading-relaxed mt-4">
              <li>Service providers who assist us in operating our website</li>
              <li>Business partners, with your consent</li>
              <li>Legal authorities, when required by law</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">5. Data Security</h2>
            <p className="text-[#4A5568] leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">6. Your Rights (GDPR)</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              If you are located in the European Union, you have the right to:
            </p>
            <ul className="list-disc pl-6 text-[#4A5568] leading-relaxed">
              <li>Access your personal data</li>
              <li>Rectify inaccurate data</li>
              <li>Erase your personal data</li>
              <li>Restrict processing of your data</li>
              <li>Data portability</li>
              <li>Object to processing</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">7. Cookies</h2>
            <p className="text-[#4A5568] leading-relaxed">
              We use cookies to improve your browsing experience. You can control cookie settings through your browser or our cookie consent banner. For more information, please see our Cookie Settings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">8. Contact Us</h2>
            <p className="text-[#4A5568] leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-[#4A5568] leading-relaxed mt-4">
              Email: adamzbj@126.com<br />
              Phone: +86-025-56201155<br />
              Address: Qinyin Ave 168, Nanjing, Jiangsu Province, China
            </p>
          </section>
        </div>
      </main>

      <Footer t={t} />
    </div>
  );
}
