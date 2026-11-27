import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { ParticipantShell } from '@/components/ParticipantShell';
import { THEZAR_BRAND } from '@/lib/brand';

export default function ParticipantSupportPage() {
  return (
    <ParticipantShell>
      <div className="space-y-6 max-w-2xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Participant Support
        </h1>

        <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial space-y-5">
          <p className="text-sm text-[#57534E]">
            Need help with your Cake Thiruvila registration, payment reconciliation, or Digital
            Event Pass? Reach out directly to the THEZAR team.
          </p>

          <div className="space-y-3 text-sm">
            <a
              href={THEZAR_BRAND.contact.phoneHref}
              className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30"
            >
              <Phone className="w-4 h-4 text-[#65000B]" />
              <span>{THEZAR_BRAND.contact.phoneDisplay}</span>
            </a>
            <a
              href={THEZAR_BRAND.contact.emailHref}
              className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30"
            >
              <Mail className="w-4 h-4 text-[#65000B]" />
              <span>{THEZAR_BRAND.contact.email}</span>
            </a>
            <a
              href={THEZAR_BRAND.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30"
            >
              <MessageCircle className="w-4 h-4 text-[#65000B]" />
              <span>WhatsApp Helpdesk</span>
            </a>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold"
          >
            <span>Submit Support Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </ParticipantShell>
  );
}
