'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function LegacyPage({ html, bodyClass = '', includeXlsx = false, includeLegacyApp = true }) {
  useEffect(() => {
    document.body.className = bodyClass;
    return () => {
      document.body.className = '';
    };
  }, [bodyClass]);

  return (
    <>
      <div id="legacy-page-root" dangerouslySetInnerHTML={{ __html: html }} />
      {includeXlsx ? (
        <Script
          src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"
          strategy="afterInteractive"
        />
      ) : null}
      {includeLegacyApp ? (
        <Script src="/assets/app.js" strategy="afterInteractive" />
      ) : null}
    </>
  );
}
