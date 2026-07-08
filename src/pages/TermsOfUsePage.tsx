import React from 'react';
import { TranslationDictionary } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface TermsOfUsePageProps {
  t: TranslationDictionary;
}

export default function TermsOfUsePage({ t }: TermsOfUsePageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLang="en" onLangChange={() => {}} t={t} />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-[#0B2545] mb-8">Terms of Use</h1>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-sm text-slate-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">1. Acceptance of Terms</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              By accessing and using the website sinergy-gearing.com (the "Website"), you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use this Website.
            </p>
            <p className="text-[#4A5568] leading-relaxed">
              <strong>TODO:</strong> This is template legal text and requires review by legal counsel to ensure compliance with applicable laws and regulations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">2. Use License</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the materials on this Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 text-[#4A5568] leading-relaxed mb-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on the Website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">3. Disclaimer</h2>
            <p className="text-[#4A5568] leading-relaxed">
              The materials on this Website are provided "as is". Nanjing Sinergy Gearing Technology Co., Ltd. makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">4. Limitations</h2>
            <p className="text-[#4A5568] leading-relaxed">
              In no event shall Nanjing Sinergy Gearing Technology Co., Ltd. or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this Website, even if Nanjing Sinergy Gearing Technology Co., Ltd. or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">5. Accuracy of Materials</h2>
            <p className="text-[#4A5568] leading-relaxed">
              The materials appearing on this Website could include technical, typographical, or photographic errors. Nanjing Sinergy Gearing Technology Co., Ltd. does not warrant that any of the materials on its Website are accurate, complete, or current. We may make changes to the materials at any time without notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">6. Product Specifications</h2>
            <p className="text-[#4A5568] leading-relaxed mb-4">
              Technical specifications, dimensions, and performance data provided on this Website are for reference purposes only. Actual product specifications may vary based on custom engineering requirements. All gearbox specifications should be confirmed with our engineering team before purchase.
            </p>
            <p className="text-[#4A5568] leading-relaxed">
              We reserve the right to modify product specifications without prior notice to improve product quality, performance, or manufacturing processes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">7. Links to Other Websites</h2>
            <p className="text-[#4A5568] leading-relaxed">
              Our Website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party websites. We encourage you to read the privacy policy and terms of use of any third-party website you visit.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">8. Intellectual Property</h2>
            <p className="text-[#4A5568] leading-relaxed">
              All content on this Website, including text, graphics, logos, images, and software, is the property of Nanjing Sinergy Gearing Technology Co., Ltd. or its content suppliers and is protected by international copyright laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">9. Governing Law</h2>
            <p className="text-[#4A5568] leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the People's Republic of China, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">10. Contact Information</h2>
            <p className="text-[#4A5568] leading-relaxed">
              If you have questions about these Terms of Use, please contact us at:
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
