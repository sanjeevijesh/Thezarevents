'use client';

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, ShieldCheck } from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

interface DigitalEventPassProps {
  participantName: string;
  registrationCode: string;
  categoryName?: string | null;
  eventDate?: string | null;
  venueName?: string | null;
  status: string;
  passToken: string;
}

export function DigitalEventPass({
  participantName,
  registrationCode,
  categoryName,
  eventDate,
  venueName,
  status,
  passToken,
}: DigitalEventPassProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (!passToken) return;
    QRCode.toDataURL(passToken, {
      width: 240,
      margin: 2,
      color: {
        dark: '#65000B',
        light: '#F8F5EF',
      },
    })
      .then(setQrDataUrl)
      .catch((err) => console.error('QR generation failed:', err));
  }, [passToken]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${registrationCode}-THEZAR-Pass-QR.png`;
    link.click();
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="bg-[#F8F5EF] border-2 border-[#D4A33D] rounded-xl overflow-hidden shadow-editorial-lg">
        {/* Deep Burgundy Header */}
        <div className="bg-[#65000B] text-[#F8F5EF] px-6 py-5 border-b-2 border-[#D4A33D]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#D4A33D] bg-[#F8F5EF] shrink-0">
                <img
                  src={THEZAR_BRAND.logo}
                  alt={THEZAR_BRAND.logoAlt}
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4A33D] font-semibold">
                  THEZAR • OFFICIAL PARTICIPANT PASS
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-[#F8F5EF]">
                  CAKE THIRUVILA
                </h2>
                <p className="font-tamil text-xs text-[#D4A33D]">கேக் திருவிழா</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#D4A33D]/20 border border-[#D4A33D]/60 text-[11px] font-semibold text-[#D4A33D]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{status}</span>
            </span>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                Participant Name
              </span>
              <span className="font-serif text-lg font-bold text-[#292929]">{participantName}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                Registration ID
              </span>
              <span className="font-mono text-base font-bold text-[#65000B]">
                {registrationCode}
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                Category
              </span>
              <span className="font-medium text-[#292929]">
                {categoryName || 'Cake Thiruvila'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                Event Date
              </span>
              <span className="font-medium text-[#292929]">
                {eventDate || 'To Be Announced'}
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                Venue
              </span>
              <span className="font-medium text-[#292929]">
                {venueName || 'To Be Announced'}
              </span>
            </div>
          </div>

          <div className="gold-rule" />

          {/* QR Code */}
          <div className="flex flex-col items-center text-center space-y-3">
            {qrDataUrl ? (
              <div className="p-3 bg-white rounded-lg border border-[#D4A33D]/60 shadow-sm">
                <img
                  src={qrDataUrl}
                  alt={`QR Pass for ${registrationCode}`}
                  width={180}
                  height={180}
                  className="w-44 h-44"
                />
              </div>
            ) : (
              <div className="w-44 h-44 bg-white/70 border border-[#D4A33D]/40 rounded-lg animate-pulse" />
            )}
            <p className="text-xs text-[#57534E] max-w-xs">
              Present your digital event pass at the registration desk.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 no-print">
        <button
          type="button"
          onClick={handleDownloadQr}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#65000B] hover:bg-[#470007] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 transition-colors cursor-pointer min-h-[44px]"
        >
          <Download className="w-4 h-4 text-[#D4A33D]" />
          <span>Download Pass QR</span>
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white hover:bg-[#F2ECE1] text-[#65000B] text-sm font-semibold border border-[#65000B]/30 transition-colors cursor-pointer min-h-[44px]"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </div>
  );
}
