'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  HelpCircle,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
} from 'lucide-react';

const faqs = [
  {
    number: '01',
    question: 'Where is KC Dental Care located in Taloja?',
    answer:
      'KC Dental Care is located at Shop No. 4, Mahir Corner, Plot 48, Taloja Phase 1 Road, opposite Parsik Bank, Sector 11, Taloja Panchanand, Taloja, Panvel, Maharashtra – 410208.',
  },
  {
    number: '02',
    question: 'Who is the dentist at KC Dental Care?',
    answer:
      'Dr. Komal Chaware is associated with KC Dental Care and provides dental care and guidance to patients visiting the clinic.',
  },
  {
    number: '03',
    question: 'What dental treatments are available at KC Dental Care?',
    answer:
      'We offer a range of dental services, including general dentistry, preventive dentistry, cosmetic dentistry, orthodontics and oral surgery.',
  },
  {
    number: '04',
    question: 'How can I book a dental appointment at KC Dental Care?',
    answer:
      'You can call us at 093265 72053 to enquire about appointments and plan your dental visit.',
  },
  {
    number: '05',
    question: 'Does KC Dental Care provide preventive dental care?',
    answer:
      'Yes. We focus on preventive dental care, including dental check-ups and guidance on maintaining healthy teeth and gums.',
  },
  {
    number: '06',
    question: 'Is KC Dental Care suitable for regular dental check-ups?',
    answer:
      'Yes. Patients can visit us for dental consultations and preventive care to monitor their oral health and identify potential problems early.',
  },
  {
    number: '07',
    question: 'What are the clinic timings of KC Dental Care?',
    answer:
      'Our regular operating hours are Monday to Saturday, 9:00 AM to 10:00 PM. The clinic remains closed on Sundays.',
  },
  {
    number: '08',
    question: 'How many Google reviews does KC Dental Care have?',
    answer:
      'KC Multispeciality Dental Clinic has received 96 Google reviews on its Google Business Profile.',
  },
  {
    number: '09',
    question: 'Where can I find a dental clinic near Taloja Phase 1?',
    answer:
      'KC Dental Care is located in Sector 11, Taloja Phase 1, opposite Parsik Bank. Patients looking for dental consultations in Taloja can contact us at 093265 72053.',
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F7FAF9] py-20 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#80B9B2]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#001F3F]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mb-14 max-w-7xl">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-[#80B9B2]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#568D87]">
              Frequently Asked Questions
            </span>
          </div>

          <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
            Before visiting a dental clinic, you may have a few questions. Here
            are some helpful answers about dental care at KC Dental Care in
            Taloja Phase 1.
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
            Common Questions About
            <span className="mt-2 text-[#6CA9A2]"> Dental Care in Taloja</span>
          </h2>
        </div>

        {/* FAQ content */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          {/* Left information panel */}
          <aside className="relative overflow-hidden rounded-3xl bg-[#001F3F] p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 rounded-full border border-white/10" />

            <div className="relative">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                <HelpCircle className="h-7 w-7" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#80B9B2]">
                Need More Information?
              </span>

              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                We are here to
                <span className="block text-[#80B9B2]">help you.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Have a question about dental treatments, consultations or
                visiting our clinic? Get in touch with KC Dental Care.
              </p>

              <div className="my-8 space-y-5 border-y border-white/15 py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Visit Our Clinic
                    </p>
                    <p className="mt-1 text-xs leading-6 text-slate-300">
                      Mahir Corner, Sector 11,
                      <br />
                      Taloja Phase 1, Panvel
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Clinic Timings
                    </p>
                    <p className="mt-1 text-xs leading-6 text-slate-300">
                      Monday – Saturday
                      <br />
                      9:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Call Our Clinic
                    </p>
                    <a
                      href="tel:09326572053"
                      className="mt-1 inline-block text-sm text-[#A6D4CE] transition-colors hover:text-white"
                    >
                      093265 72053
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="tel:09326572053"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-xl bg-[#80B9B2] px-5 py-4 text-sm font-bold text-[#001F3F] transition-colors hover:bg-white"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5" />
                  Contact KC Dental Care
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </aside>

          {/* Right accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.number}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#80B9B2] bg-white shadow-md shadow-[#001F3F]/5'
                      : 'border-[#E0EAE7] bg-white hover:border-[#80B9B2]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.number}`}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`hidden shrink-0 font-display text-sm font-semibold sm:block ${
                        isOpen ? 'text-[#568D87]' : 'text-slate-400'
                      }`}
                    >
                      {faq.number}
                    </span>

                    <span
                      className={`flex-1 text-sm font-semibold leading-6 sm:text-base ${
                        isOpen ? 'text-[#001F3F]' : 'text-slate-700'
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#001F3F] text-white'
                          : 'bg-[#80B9B2]/15 text-[#568D87]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${faq.number}`}
                    hidden={!isOpen}
                    className="px-5 pb-6 sm:px-6 sm:pl-14"
                  >
                    <div className="border-t border-[#E7EFED] pt-4">
                      <p className="text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </p>

                      {index === 3 && (
                        <a
                          href="tel:09326572053"
                          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#568D87] hover:text-[#001F3F]"
                        >
                          Call 093265 72053
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#DCE8E5] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-slate-500">
            Still have questions? Our clinic team can help you with appointment
            enquiries and general dental care information.
          </p>

          <a
            href="tel:09326572053"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#001F3F] transition-colors hover:text-[#568D87]"
          >
            Speak to Our Clinic
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
