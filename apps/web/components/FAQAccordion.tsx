'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FAQItem {
  id: string;
  category?: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-white border border-[#D4A33D]/35 rounded-lg overflow-hidden transition-shadow hover:shadow-editorial"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#292929] hover:text-[#65000B] transition-colors min-h-[52px] cursor-pointer"
            >
              <span className="font-serif text-base sm:text-lg font-semibold">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A33D] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#57534E] leading-relaxed border-t border-[#D4A33D]/15">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
