/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language, TranslationDictionary } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  t: TranslationDictionary;
}

export default function Layout({
  children,
  currentLang,
  onLangChange,
  t,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col selection:bg-orange-500 selection:text-white font-sans">
      {/* Sticky Global Navbar */}
      <Navbar
        currentLang={currentLang}
        onLangChange={onLangChange}
        t={t}
      />

      {/* Page Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Corporate Global Footer */}
      <Footer t={t} />
    </div>
  );
}
