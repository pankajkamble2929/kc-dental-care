'use client';

import {
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Sparkles,
  Smile,
} from 'lucide-react';

import { FaTooth, FaWandMagicSparkles, FaChild } from 'react-icons/fa6';

import { GiToothbrush } from 'react-icons/gi';

const treatments = [
  {
    title: 'General Dentistry',
    description:
      'Maintain healthy teeth and gums with routine dental consultations, examinations and treatments for common oral health concerns.',
    detail: 'Complete care for everyday oral health.',
    icon: FaTooth,
    iconBg: 'bg-[#EAF5F2]',
    iconColor: 'text-[#568D87]',
  },
  {
    title: 'Dental Implants',
    description:
      'Replace missing teeth with dental implant solutions designed to restore your smile, improve chewing function and support oral health.',
    detail: 'Modern solutions for missing teeth.',
    icon: FaTooth,
    iconBg: 'bg-[#EEF3FA]',
    iconColor: 'text-[#315A83]',
  },
  {
    title: 'Root Canal Treatment',
    description:
      'Treat infected or damaged tooth pulp with root canal treatment, helping preserve your natural tooth when clinically suitable.',
    detail: 'Treatment focused on saving natural teeth.',
    icon: GiToothbrush,
    iconBg: 'bg-[#F0F1FA]',
    iconColor: 'text-[#7279B0]',
  },
  {
    title: 'Teeth Whitening',
    description:
      'Brighten your smile with professional teeth whitening options designed to reduce tooth discolouration and improve the appearance of your teeth.',
    detail: 'A brighter smile with professional care.',
    icon: Smile,
    iconBg: 'bg-[#FFF7E8]',
    iconColor: 'text-[#C18D36]',
  },
  {
    title: 'Cosmetic Dentistry',
    description:
      'Enhance your smile with cosmetic dental treatments focused on improving the appearance, shape and overall aesthetics of your teeth.',
    detail: 'Aesthetic solutions for a confident smile.',
    icon: FaWandMagicSparkles,
    iconBg: 'bg-[#F6F0FA]',
    iconColor: 'text-[#9771AC]',
  },
  {
    title: 'Pediatric Dentistry',
    description:
      'Support your child’s oral health with age-appropriate dental check-ups, preventive care and guidance for developing healthy dental habits.',
    detail: 'Gentle dental care for growing smiles.',
    icon: FaChild,
    iconBg: 'bg-[#FDF2EC]',
    iconColor: 'text-[#C27E57]',
  },
];

export default function DentalTreatments() {
  return (
    <section
      id="treatments"
      className="relative overflow-hidden bg-[#F7FAF9] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#80B9B2]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#001F3F]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* SECTION INTRODUCTION */}

        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-[#80B9B2]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#568D87]">
              Our Dental Services
            </span>

            <span className="h-px w-9 bg-[#80B9B2]" />
          </div>

          <h2 className="font-display text-3xl font-semibold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
            Dental Treatments in Taloja
            <span className="block text-[#6CA9A2]">For Every Smile.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            From routine dental check-ups to advanced smile enhancement
            treatments, explore our range of dental services designed to support
            your oral health and confidence.
          </p>

          <div className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-[#6CA9A2]" />
              Comprehensive Dental Care
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-[#6CA9A2]" />
              Patient-Focused Approach
            </div>
          </div>
        </div>

        {/* TREATMENT CARDS */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment) => {
            const Icon = treatment.icon;

            return (
              <article
                key={treatment.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E1EBE8] bg-white p-7 shadow-[0_5px_25px_rgba(0,31,63,0.025)] transition-all duration-500 hover:-translate-y-2 hover:border-[#80B9B2]/60 hover:shadow-[0_20px_45px_rgba(0,31,63,0.09)] sm:p-8"
              >
                {/* CARD DECORATION */}

                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#F7FAF9] transition-colors duration-500 group-hover:bg-[#EAF5F2]" />

                {/* ICON */}

                <div className="relative mb-7 flex items-start justify-between">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${treatment.iconBg} transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className={`h-7 w-7 ${treatment.iconColor}`} />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8EFED] text-[#80B9B2] transition-all duration-300 group-hover:border-[#80B9B2] group-hover:bg-[#80B9B2] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* CARD CONTENT */}

                <div className="relative flex flex-1 flex-col">
                  <h3 className="text-xl font-semibold text-[#001F3F] transition-colors duration-300 group-hover:text-[#568D87] sm:text-[22px]">
                    {treatment.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {treatment.description}
                  </p>

                  <div className="my-6 h-px w-full bg-[#E8EFED]" />

                  {/* CARD DETAIL */}

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6CA9A2]" />

                    <p className="text-xs font-semibold leading-6 text-slate-500">
                      {treatment.detail}
                    </p>
                  </div>
                </div>

                {/* BOTTOM HOVER ACCENT */}

                <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-[#80B9B2] transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* BOTTOM CONTACT CTA */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#DFEAE6] bg-white px-6 py-7 shadow-sm sm:flex-row sm:px-9">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#568D87] sm:flex">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#001F3F]">
                Your Healthier Smile Starts Here
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Talk to our dental team and take the first step towards better
                oral health.
              </p>
            </div>
          </div>

          <a
            href="tel:09326572053"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-[#001F3F] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#568D87]"
          >
            <Phone className="h-4 w-4" />
            Speak With Our Clinic
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
