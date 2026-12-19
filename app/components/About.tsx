import Image from 'next/image';
import {
  ArrowUpRight,
  ShieldCheck,
  HeartHandshake,
  ClipboardCheck,
  Sparkles,
  HeartPulse,
  Stethoscope,
  Award,
} from 'lucide-react';
import { FaTooth } from 'react-icons/fa6';

const carePrinciples = [
  {
    icon: HeartHandshake,
    title: 'Patient Understanding',
    description: "Understanding every patient's dental concerns.",
  },
  {
    icon: ClipboardCheck,
    title: 'Personalised Recommendations',
    description: 'Providing personalised treatment recommendations.',
  },
  {
    icon: HeartPulse,
    title: 'Preventive Dentistry',
    description: 'Encouraging preventive dental care.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene & Safety',
    description: 'Maintaining high standards of hygiene and patient safety.',
  },
  {
    icon: Stethoscope,
    title: 'Long-Term Oral Health',
    description:
      'Supporting long-term oral health through regular dental visits.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F7FAFA] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND DECORATIONS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#80B9B2]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-[#001F3F]/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ABOUT MAIN CONTENT */}

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT IMAGE */}

          <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:mx-0">
            {/* DECORATIVE FRAME */}

            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[60px] border-l-2 border-t-2 border-[#80B9B2]/70"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-32 w-32 rounded-br-[60px] border-b-2 border-r-2 border-[#80B9B2]/70"
            />

            {/* MAIN IMAGE CONTAINER */}

            <div className="relative aspect-4/5 overflow-hidden rounded-4xl border-8 border-white bg-[#DCECE9] shadow-2xl shadow-[#001F3F]/10">
              <Image
                src="/kc-dental-clinic.webp"
                alt="Modern dental care environment at KC Dental Care"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />

              {/* IMAGE OVERLAY */}

              <div className="absolute inset-0 bg-linear-to-t from-[#001F3F]/60 via-transparent to-transparent" />

              {/* IMAGE CAPTION */}

              <div className="absolute bottom-7 left-6 right-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#001F3F] shadow-lg">
                  <FaTooth size={22} />
                </div>

                <p className="font-display text-xl font-bold text-white">
                  KC Dental Care
                </p>

                <p className="mt-1 text-xs font-medium tracking-wide text-white/80">
                  Beyond Beautiful Smiles
                </p>
              </div>
            </div>

            {/* FLOATING CARE BADGE */}

            <div className="absolute -right-5 top-16 flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-[#001F3F]/10 sm:-right-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#80B9B2]/20 text-[#001F3F]">
                <HeartHandshake size={21} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#001F3F]">
                  Patient First
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Care with compassion
                </p>
              </div>
            </div>

            {/* FLOATING TOOTH DECORATION */}

            <div className="absolute -bottom-5 -left-5 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white bg-[#001F3F] text-white shadow-xl">
              <FaTooth size={29} />
            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className="lg:col-span-7">
            {/* SECTION LABEL */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#80B9B2]/40 bg-white px-4 py-2 shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#80B9B2]/15 text-[#001F3F]">
                <Sparkles size={15} />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#001F3F] sm:text-xs">
                About KC Dental Care
              </span>
            </div>

            {/* HEADING */}

            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
              Complete Dental Care for Every Smile in{' '}
              <span className="text-[#6CA9A2]">Taloja Phase 1</span>
            </h2>

            {/* INTRODUCTION */}

            <p className="mt-7 text-base leading-8 text-slate-600 sm:text-lg">
              Good dental care is about more than treating a toothache. It is
              about protecting your oral health and helping you feel confident
              about your smile.
            </p>

            {/* ABOUT DESCRIPTION */}

            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                Welcome to{' '}
                <strong className="font-semibold text-[#001F3F]">
                  KC Dental Care
                </strong>
                , where we focus on providing comprehensive dental care for
                individuals and families in Taloja Phase 1 and nearby areas of
                Panvel.
              </p>

              <p>
                Our vision is to become a leading dental clinic in the area,
                recognised for quality patient care, professional expertise and
                modern dental treatments.
              </p>

              <p>
                We understand that every patient has different dental needs.
                That is why we take time to understand your concerns, assess
                your oral health and suggest suitable treatment options.
              </p>

              <p>
                From preventive dental care to cosmetic improvements and
                specialised procedures, our aim is to make quality dental care
                accessible and comfortable.
              </p>
            </div>

            {/* VISION HIGHLIGHT */}

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-[#80B9B2]/30 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#001F3F]">
                <Award size={22} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#001F3F]">Our Vision</p>

                <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
                  Quality patient care, professional expertise and modern dental
                  treatments for the community.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CARE PRINCIPLES */}

        <div className="mt-24">
          {/* PRINCIPLES HEADING */}

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 text-[#6CA9A2]">
              <span className="h-px w-8 bg-[#80B9B2]" />

              <span className="text-[10px] font-bold uppercase tracking-[3px]">
                Our Commitment
              </span>

              <span className="h-px w-8 bg-[#80B9B2]" />
            </div>

            <h3 className="font-display text-2xl font-bold leading-tight text-[#001F3F] sm:text-3xl">
              At KC Dental Care, we focus on:
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Every step of your dental journey is guided by care, understanding
              and attention to your oral health.
            </p>
          </div>

          {/* PRINCIPLE CARDS */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {carePrinciples.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#80B9B2]/50 hover:shadow-xl hover:shadow-[#001F3F]/5"
                >
                  {/* CARD NUMBER */}

                  <span className="absolute right-5 top-5 font-display text-3xl font-bold text-[#001F3F]/5">
                    0{index + 1}
                  </span>

                  {/* ICON */}

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#001F3F] transition-all duration-300 group-hover:bg-[#001F3F] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  {/* TITLE */}

                  <h4 className="text-sm font-bold leading-6 text-[#001F3F]">
                    {item.title}
                  </h4>

                  {/* DESCRIPTION */}

                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {item.description}
                  </p>

                  {/* BOTTOM DECORATION */}

                  <div className="mt-6 h-1 w-10 rounded-full bg-[#80B9B2] transition-all duration-300 group-hover:w-16" />
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM MESSAGE */}

        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#001F3F] px-7 py-8 text-center sm:px-10 md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#80B9B2]">
              <FaTooth size={24} />
            </div>

            <div>
              <p className="font-display text-lg font-bold text-white">
                Beyond Beautiful Smiles
              </p>

              <p className="mt-1 text-xs text-slate-300">
                Your oral health deserves thoughtful care.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#80B9B2] px-6 py-3 text-xs font-bold text-[#001F3F] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Book Your Appointment
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
