import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';

type LegalSection = {
  title: string;
  content: string[];
};

type LegalPageProps = {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  subtitle,
  lastUpdated = '20 December 2026',
  sections,
}: LegalPageProps) {
  return (
    <section className="min-h-screen bg-[#F7FAF9] pt-28 pb-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#568D87] transition hover:text-[#001F3F]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-[#E4ECEA] bg-white shadow-sm">
          <div className="bg-[#001F3F] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="mb-6 flex items-center gap-2 text-sm text-[#A9D5CF]">
              <ShieldCheck size={18} />
              KC Dental Care
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#80B9B2]">
              Legal Information
            </p>

            <h1 className="font-display text-3xl leading-tight sm:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {subtitle}
            </p>

            <p className="mt-7 text-xs text-slate-400">
              Last updated: {lastUpdated}
            </p>
          </div>

          <div className="px-7 py-10 sm:px-12 sm:py-14">
            <div className="mb-10 rounded-2xl bg-[#F1F7F5] p-5 text-sm leading-7 text-slate-600">
              This page explains the terms and information relevant to your use
              of the KC Dental Care website. Please read it carefully.
            </div>

            <div className="space-y-10">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  className="grid gap-3 border-b border-[#E8EFED] pb-8 last:border-0 last:pb-0 sm:grid-cols-[220px_1fr] sm:gap-8"
                >
                  <h2 className="font-display text-lg text-[#001F3F]">
                    <span className="mr-2 text-sm text-[#80B9B2]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.title}
                  </h2>

                  <div className="space-y-4">
                    {section.content.map((paragraph, i) => (
                      <p key={i} className="text-sm leading-8 text-slate-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-[#001F3F] p-6 text-white sm:p-8">
              <p className="font-display text-xl">
                Need to contact KC Dental Care?
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                For questions about this page or the clinic, please contact us
                by phone.
              </p>
              <a
                href="tel:09326572053"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#A9D5CF] hover:text-white"
              >
                Call 093265 72053 <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © 2026 KC Dental Care. All rights reserved.
        </p>
      </div>
    </section>
  );
}
