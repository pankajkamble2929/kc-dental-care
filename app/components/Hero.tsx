import Link from 'next/link';
import {
  ArrowUpRight,
  Phone,
  MapPin,
  Star,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';
import Image from 'next/image';

import { FaTooth, FaTeeth } from 'react-icons/fa6';

const trustHighlights = [
  {
    title: '96 Google Reviews',
    icon: Star,
  },
  {
    title: 'Comprehensive Dental Treatments',
    icon: ShieldCheck,
  },
  {
    title: 'Personalized Patient Care',
    icon: HeartHandshake,
  },
  {
    title: 'Conveniently Located in Taloja Phase 1',
    icon: MapPin,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F7FAFA]"
    >
      {/* BACKGROUND DECORATIONS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-[#80B9B2]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-[#001F3F]/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-24 -z-10 hidden text-[#80B9B2]/10 lg:block"
      >
        <FaTooth size={100} />
      </div>

      {/* MAIN CONTAINER */}

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:pb-20 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* LEFT CONTENT */}

        <div className="relative z-10 lg:col-span-7">
          {/* TOP LABEL */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#80B9B2]/40 bg-white px-4 py-2 shadow-sm shadow-[#001F3F]/5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#80B9B2]/15 text-[#001F3F]">
              <FaTooth size={13} />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#001F3F] sm:text-xs">
              Welcome to KC Dental Care
            </span>

            <Sparkles size={14} className="text-[#80B9B2]" />
          </div>

          {/* HERO HEADING */}

          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.2] tracking-tight text-[#001F3F] sm:text-5xl">
            Dental Clinic in{' '}
            <span className="relative inline-block text-[#6CA9A2]">
              Taloja Phase 1
              <svg
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full"
              >
                <path
                  d="M3 8 C75 1 200 1 297 7"
                  stroke="#80B9B2"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            for Complete Smile Care
          </h1>

          {/* INTRODUCTION */}

          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            A healthy smile starts with the right dental care. At KC Dental
            Care, we make every visit comfortable, convenient and focused on
            your oral health.
          </p>

          {/* DESCRIPTION */}

          <div className="mt-5 max-w-2xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            <p>
              Looking for a dental clinic in Taloja Phase 1? At{' '}
              <strong className="font-semibold text-[#001F3F]">
                KC Dental Care
              </strong>
              , we provide personalized dental treatments to help you maintain
              healthy teeth, healthy gums and a confident smile.
            </p>

            <p>
              Led by{' '}
              <strong className="font-semibold text-[#001F3F]">
                Dr. Komal Chaware
              </strong>
              , our clinic offers comprehensive dental care, from routine
              check-ups and preventive treatments to cosmetic dentistry,
              orthodontics and advanced dental procedures.
            </p>

            <p>
              Whether you need relief from tooth pain, want to improve your
              smile or simply need a regular dental check-up, we are here to
              help.
            </p>
          </div>

          {/* CTA BUTTONS */}

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            {/* BOOK APPOINTMENT */}

            <Link
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#001F3F] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#001F3F]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B355C] hover:shadow-2xl"
            >
              <CalendarCheck size={18} className="text-[#80B9B2]" />
              Book Your Appointment
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            {/* CALL BUTTON */}

            <a
              href="tel:09326572053"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#001F3F]/15 bg-white px-7 py-4 text-sm font-bold text-[#001F3F] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#80B9B2] hover:bg-[#80B9B2]/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#80B9B2]/20 transition-colors group-hover:bg-[#80B9B2]">
                <Phone size={15} />
              </span>
              Call Now
            </a>
          </div>

          {/* TRUST HIGHLIGHTS */}

          <div className="mt-11 border-t border-[#001F3F]/10 pt-7">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[2.5px] text-slate-400">
              Why Choose KC Dental Care
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {trustHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#80B9B2]/25 bg-white text-[#6CA9A2] shadow-sm transition-all duration-300 group-hover:border-[#80B9B2] group-hover:bg-[#001F3F] group-hover:text-white">
                      <Icon size={17} />
                    </div>

                    <span className="text-xs font-semibold leading-5 text-slate-600 transition-colors group-hover:text-[#001F3F] sm:text-sm">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE AREA */}

        <div className="relative mx-auto w-full max-w-md self-start lg:col-span-5 lg:max-w-none">
          {/* OUTER DECORATIVE FRAME */}

          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-32 w-32 rounded-tr-[60px] border-r-2 border-t-2 border-[#80B9B2]/60 sm:-right-5 sm:-top-5"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 h-32 w-32 rounded-bl-[60px] border-b-2 border-l-2 border-[#80B9B2]/60 sm:-bottom-5 sm:-left-5"
          />

          {/* MAIN DOCTOR IMAGE */}

          <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-t-full rounded-b-[180px] border-8 border-white bg-[#E7F1F0] shadow-2xl shadow-[#001F3F]/15 sm:border-12">
            <Image
              src="/dr-komal-chaware.png"
              alt="Dr. Komal Chaware at KC Dental Care"
              fill
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 40vw"
              className="object-cover object-top"
            />

            {/* IMAGE OVERLAY */}

            <div className="absolute inset-0 bg-linear-to-t from-[#001F3F]/20 via-transparent to-transparent pointer-events-none" />

            {/* FLOATING DECORATIONS */}

            <div className="absolute right-5 top-28 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-[#001F3F] shadow-lg backdrop-blur-md">
              <FaTeeth size={27} />
            </div>

            <Sparkles
              size={27}
              className="absolute left-7 top-32 text-[#6CA9A2]"
            />

            <Sparkles
              size={17}
              className="absolute bottom-36 right-8 text-[#80B9B2]"
            />
          </div>

          {/* DOCTOR NAME BADGE */}

          <div className="absolute -left-5 top-1/3 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-[#001F3F]/10 lg:flex lg:-left-12">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/20 text-[#001F3F]">
              <FaTooth size={22} />
            </div>

            <div>
              <p className="text-xs font-bold text-[#001F3F]">
                Dr. Komal Chaware
              </p>

              <div className="mt-1 flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-[#6CA9A2]" />
                <p className="text-[10px] font-medium text-slate-500">
                  Your Smile Care Specialist
                </p>
              </div>
            </div>
          </div>

          {/* GOOGLE REVIEWS BADGE */}

          <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-[#001F3F]/10 sm:-right-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7E7] text-[#D6A33D]">
              <Star size={21} fill="currentColor" />
            </div>

            <div>
              <div className="flex items-center gap-1">
                <p className="text-lg font-bold text-[#001F3F]">96</p>
                <span className="text-xs font-semibold text-slate-500">
                  Google Reviews
                </span>
              </div>
              <p className="text-[10px] text-slate-500">Patient feedback</p>
            </div>
          </div>

          {/* LOCATION ICON */}

          <div
            aria-hidden="true"
            className="absolute -right-3 top-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#001F3F] text-white shadow-lg sm:-right-8"
          >
            <MapPin size={19} />
          </div>

          {/* BOTTOM DECORATION */}

          <div
            aria-hidden="true"
            className="absolute -bottom-12 left-1/2 -z-10 h-28 w-28 -translate-x-1/2 rounded-full bg-[#80B9B2]/20 blur-2xl"
          />
        </div>
      </div>

      {/* BOTTOM DECORATIVE LINE */}

      <div className="h-1 w-full bg-linear-to-r from-[#001F3F] via-[#80B9B2] to-[#001F3F]" />
    </section>
  );
}
