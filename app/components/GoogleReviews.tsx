import Link from 'next/link';
import {
  ArrowUpRight,
  Star,
  MessageCircle,
  HeartHandshake,
  ShieldCheck,
  Quote,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';

/* GOOGLE G ICON */

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.8Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.5 16 44 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18l6.8-5.2Z"
      />
      <path
        fill="#EA4335"
        d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.7 29.5 4 24 4 16 4 9.2 8.5 5.8 15l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}

/* STAR DISPLAY */

function ReviewStars() {
  return (
    <div
      className="flex items-center gap-1"
      aria-label="Google review stars graphic"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={19}
          fill="#F5B942"
          stroke="#F5B942"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

/* TRUST HIGHLIGHTS */

const trustPoints = [
  {
    icon: HeartHandshake,
    title: 'Patient-first approach',
    description: 'Understanding individual dental concerns.',
  },
  {
    icon: ShieldCheck,
    title: 'Personalized care',
    description: 'Treatments based on individual needs.',
  },
  {
    icon: MessageCircle,
    title: 'Patient feedback',
    description: "Valuing every patient's experience.",
  },
];

export default function GoogleReviews() {
  const googleReviewsUrl =
    'https://www.google.com/maps/search/?api=1&query=KC+Multispeciality+Dental+Clinic+Taloja+Phase+1+Navi+Mumbai';

  return (
    <section
      id="reviews"
      className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND DECORATIONS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#80B9B2]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-96 w-96 rounded-full bg-[#001F3F]/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 top-20 -z-10 hidden text-[#80B9B2]/15 lg:block"
      >
        <Quote size={110} strokeWidth={1} />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* SECTION INTRODUCTION */}

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT CONTENT */}

          <div className="lg:col-span-7">
            {/* EYEBROW */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#80B9B2]/40 bg-[#F2F8F7] px-4 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#001F3F] shadow-sm">
                <MessageCircle size={15} />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#001F3F] sm:text-xs">
                Google Ratings & Patient Trust
              </span>

              <Sparkles size={14} className="text-[#80B9B2]" />
            </div>

            {/* HEADING */}

            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
              Trusted by Patients in Taloja Phase 1 –{' '}
              <span className="text-[#6CA9A2]">See What They Say About Us</span>
            </h2>

            {/* INTRODUCTION */}

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
              Choosing a dentist is an important decision. We believe patient
              experiences and feedback help you make that decision with
              confidence.
            </p>

            {/* MAIN DESCRIPTION */}

            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                At KC Dental Care, we value the trust our patients place in us.
                Our focus is on providing attentive care, understanding
                individual dental concerns and recommending treatments based on
                each patient&apos;s needs.
              </p>

              <p>
                Our Google Business Profile has received{' '}
                <strong className="font-bold text-[#001F3F]">
                  96 patient reviews
                </strong>
                , reflecting the experiences shared by people who have visited
                our clinic.
              </p>
            </div>

            {/* TRUST POINTS */}

            <div className="mt-9 grid gap-5 sm:grid-cols-3">
              {trustPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <div key={point.title} className="group">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#001F3F] transition-all duration-300 group-hover:bg-[#001F3F] group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-sm font-bold text-[#001F3F]">
                      {point.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT GOOGLE REVIEW CARD */}

          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            {/* DECORATIVE CORNERS */}

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-28 w-28 rounded-tr-[50px] border-r-2 border-t-2 border-[#80B9B2]/60"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-28 w-28 rounded-bl-[50px] border-b-2 border-l-2 border-[#80B9B2]/60"
            />

            {/* MAIN CARD */}

            <div className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-[#001F3F]/10 sm:p-9">
              {/* CARD TOP */}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <GoogleIcon />

                  <div>
                    <p className="text-sm font-bold text-[#001F3F]">
                      Google Reviews
                    </p>

                    <p className="mt-0.5 text-xs text-slate-400">
                      Patient feedback
                    </p>
                  </div>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#80B9B2]/15 text-[#001F3F]">
                  <MessageCircle size={18} />
                </div>
              </div>

              {/* DIVIDER */}

              <div className="my-7 h-px bg-slate-100" />

              {/* CLINIC NAME */}

              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-[#80B9B2]" />

                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  KC Multispeciality Dental Clinic
                </p>
              </div>

              {/* REVIEW COUNT */}

              <div className="mt-6">
                <div className="flex items-end gap-3">
                  <span className="font-display text-7xl font-bold leading-none tracking-tight text-[#001F3F] sm:text-8xl">
                    96
                  </span>

                  <div className="pb-2">
                    <p className="text-sm font-bold text-[#001F3F]">
                      Patient Reviews
                    </p>

                    <p className="mt-1 text-xs text-slate-500">On Google</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <ReviewStars />

                  <span className="text-xs text-slate-500">
                    Google patient reviews
                  </span>
                </div>
              </div>

              {/* DECORATIVE REVIEW MESSAGE */}

              <div className="mt-7 rounded-2xl bg-[#F2F8F7] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Quote size={18} className="text-[#80B9B2]" />

                  <span className="text-xs font-bold uppercase tracking-wider text-[#001F3F]">
                    Your feedback matters
                  </span>
                </div>

                <p className="text-sm leading-7 text-slate-600">
                  Read feedback from patients who have visited our dental clinic
                  in Taloja Phase 1.
                </p>
              </div>

              {/* GOOGLE CTA */}

              <Link
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#001F3F] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#001F3F]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B355C]"
              >
                <GoogleIcon />
                Read Our Google Reviews
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <p className="mt-4 text-center text-[10px] text-slate-400">
                Opens our Google Business Profile search.
              </p>
            </div>

            {/* FLOATING DECORATIVE BADGE */}

            <div className="absolute -right-3 -top-8 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white bg-[#80B9B2] text-[#001F3F] shadow-lg sm:-right-6">
              <HeartHandshake size={28} />
            </div>

            {/* BOTTOM DECORATION */}

            <div className="absolute -bottom-5 right-10 -z-10 h-24 w-24 rounded-full bg-[#80B9B2]/20 blur-2xl" />
          </div>
        </div>

        {/* OUR PROMISE */}

        <div className="relative mt-20 overflow-hidden rounded-3xl border border-[#80B9B2]/30 bg-[#F0F7F6] px-6 py-8 sm:px-10 sm:py-10">
          {/* DECORATIVE ELEMENT */}

          <div
            aria-hidden="true"
            className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-20 border-[#80B9B2]/10"
          />

          <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#001F3F] text-[#80B9B2] shadow-lg shadow-[#001F3F]/10">
              <HeartHandshake size={27} />
            </div>

            <div className="flex-1">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2.5px] text-[#6CA9A2]">
                Our Promise
              </p>

              <p className="max-w-4xl text-base font-medium leading-8 text-[#001F3F] sm:text-lg">
                Every patient deserves to feel heard, respected and comfortable
                throughout their dental treatment journey.
              </p>
            </div>

            <div className="hidden shrink-0 text-[#80B9B2] md:block">
              <CheckCircle2 size={38} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
