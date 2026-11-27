'use client';

import React, { useEffect, useRef, useState } from 'react';
import { QrCode, CheckCircle2, AlertTriangle, XCircle, Camera } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';

export default function AdminScannerPage() {
  const [manualInput, setManualInput] = useState('');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [result, setResult] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const verifyPass = async (payload: { passToken?: string; registrationCode?: string }) => {
    const res = await fetch('/api/passes/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, checkIn: true }),
    });
    const data = await res.json();
    setResult(data);
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = manualInput.trim();
    if (!val) return;
    if (val.startsWith('THZPASS_')) {
      await verifyPass({ passToken: val });
    } else {
      await verifyPass({ registrationCode: val });
    }
  };

  useEffect(() => {
    let stream: MediaStream | null = null;
    let timer: any = null;

    async function startCamera() {
      if (!cameraActive) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        if ('BarcodeDetector' in window) {
          const detector = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
          timer = setInterval(async () => {
            if (!videoRef.current) return;
            try {
              const codes = await detector.detect(videoRef.current);
              if (codes?.[0]?.rawValue) {
                setCameraActive(false);
                await verifyPass({ passToken: codes[0].rawValue });
              }
            } catch {}
          }, 500);
        } else {
          setCameraError(
            'Camera QR auto-detection is not supported in this browser. Use manual Registration ID lookup below.'
          );
        }
      } catch {
        setCameraError(
          'Camera permission denied or unavailable. Use manual Registration ID / Pass Token verification below.'
        );
        setCameraActive(false);
      }
    }

    startCamera();
    return () => {
      if (timer) clearInterval(timer);
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, [cameraActive]);

  return (
    <AdminShell>
      <div className="space-y-6 max-w-2xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          QR Pass Scanner &amp; Check-In
        </h1>

        {/* Camera Scanner */}
        <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-[#65000B] flex items-center gap-2">
              <QrCode className="w-5 h-5 text-[#D4A33D]" />
              <span>Camera QR Verification</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setCameraError(null);
                setCameraActive((p) => !p);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#65000B] text-[#F8F5EF] text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              <Camera className="w-4 h-4 text-[#D4A33D]" />
              <span>{cameraActive ? 'Stop Camera' : 'Start Camera'}</span>
            </button>
          </div>

          {cameraError && (
            <p className="text-xs text-amber-800 bg-amber-50 p-3 rounded border border-amber-200">
              {cameraError}
            </p>
          )}

          {cameraActive && (
            <video
              ref={videoRef}
              className="w-full max-h-72 rounded-lg bg-black object-cover"
              playsInline
              muted
            />
          )}
        </div>

        {/* Manual Registration ID / Token Lookup */}
        <form
          onSubmit={handleManualSubmit}
          className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4"
        >
          <h2 className="font-serif text-lg font-bold text-[#65000B]">
            Manual Registration ID / Pass Token Check-In
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="Enter THZ-CT-000001 or THZPASS_..."
              className="flex-1 px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm font-mono"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold min-h-[44px] cursor-pointer"
            >
              Verify &amp; Check In
            </button>
          </div>
        </form>

        {/* Verification Result */}
        {result && (
          <div
            role="status"
            className={`p-6 rounded-xl border-2 space-y-2 ${
              result.status === 'VALID_REGISTRATION'
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : result.status === 'ALREADY_CHECKED_IN'
                ? 'bg-amber-50 border-amber-400 text-amber-950'
                : 'bg-red-50 border-red-400 text-red-950'
            }`}
          >
            <div className="flex items-center gap-2 font-serif text-xl font-bold">
              {result.status === 'VALID_REGISTRATION' ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              ) : result.status === 'ALREADY_CHECKED_IN' ? (
                <AlertTriangle className="w-6 h-6 text-amber-700" />
              ) : (
                <XCircle className="w-6 h-6 text-red-700" />
              )}
              <span>{result.message}</span>
            </div>
            {result.registration && (
              <div className="text-sm space-y-1 pt-1">
                <p>
                  <strong>Participant:</strong> {result.registration.fullName}
                </p>
                <p>
                  <strong>Registration ID:</strong> {result.registration.registrationCode}
                </p>
                <p>
                  <strong>Category:</strong> {result.registration.categoryName}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
