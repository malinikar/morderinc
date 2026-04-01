"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem, Package } from "@/constants";

function AccordionItem({ title, children }: { title: string; children: string | string[] }) {
  const [open, setOpen] = useState(false);
  const paragraphs = Array.isArray(children) ? children : [children];
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-semibold tracking-wide hover:bg-white/5 transition-colors"
      >
        <span>{title}</span>
        <ChevronDown
          className="size-4 shrink-0 transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-white/70 leading-relaxed border-t border-white/10">
          {paragraphs.map((para, i) => (
            <p key={i} className="pt-4">{para}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export function PackagesAccordion({ packages }: { packages: Package[] }) {
  return (
    <section className="bg-black px-6 py-14">
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="chelsea text-center text-3xl font-bold mb-10">Event Packages</h2>
        {packages.map((pkg) => (
          <AccordionItem key={pkg.title} title={pkg.title}>
            {pkg.body}
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}

export function FaqAccordion({ faq }: { faq: FaqItem[] }) {
  return (
    <section className="bg-black px-6 py-14">
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="chelsea text-center text-3xl font-bold mb-10">General FAQ</h2>
        {faq.map((item) => (
          <AccordionItem key={item.q} title={item.q}>
            {item.a}
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}
