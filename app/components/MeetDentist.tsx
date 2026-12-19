import Image from 'next/image';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  Sparkles,
  Phone,
} from 'lucide-react';

export default function MeetDentist() {
  return (
    <section
      id="meet-dentist"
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
              Meet Your Dentist
            </span>
          </div>

          <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
            Behind every good dental experience is a professional who
            understands your concerns and guides you in the right direction.
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
            Meet Dr. Komal Chaware
            <span className="mt-2 text-[#6CA9A2]">
              {' '}
              at KC Dental Care, Taloja
            </span>
          </h2>
        </div>

        {/* Profile layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Dentist photograph */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[60px] border-l-2 border-t-2 border-[#80B9B2] sm:-left-6 sm:-top-6" />

            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-br-[60px] border-b-2 border-r-2 border-[#80B9B2] sm:-bottom-6 sm:-right-6" />

            <div className="relative aspect-4/5 overflow-hidden rounded-[28px] bg-[#DCEAE7]">
              <Image
                src="/dr-komal-chaware.png"
                alt="Dr. Komal Chaware at KC Dental Care"
                fill
                priority={false}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-top"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#001F3F]/80 via-[#001F3F]/20 to-transparent p-6 pt-20">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8E0DB]">
                  Your Dental Care Partner
                </p>
                <p className="mt-2 text-xl font-semibold text-white">
                  Dr. Komal Chaware
                </p>
                <p className="mt-1 text-sm text-white/80">
                  KC Dental Care · Taloja Phase 1
                </p>
              </div>
            </div>

            {/* Floating detail */}
            <div className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-[#E2ECE9] bg-white p-3 shadow-xl sm:-right-8 sm:p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#568D87]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#001F3F]">
                  Patient-oriented
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Dental care approach
                </p>
              </div>
            </div>
          </div>

          {/* Dentist introduction */}
          <div className="lg:py-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#80B9B2]/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#568D87]">
              <Sparkles className="h-4 w-4" />
              Your Dentist
            </span>

            <h3 className="mt-6 font-display text-3xl font-semibold text-[#001F3F] sm:text-4xl">
              Dr. Komal Chaware
            </h3>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#80B9B2]" />

            <p className="mt-7 text-base leading-8 text-slate-600">
              <strong className="font-semibold text-[#001F3F]">
                Dr. Komal Chaware
              </strong>{' '}
              is associated with KC Dental Care and focuses on providing
              patient-oriented dental care.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              At our clinic in Taloja Phase 1, we believe that good dentistry
              starts with listening to patients. Understanding their concerns,
              evaluating their oral health and explaining suitable treatment
              options are important parts of our approach.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              Whether you visit us for a regular dental check-up, tooth-related
              discomfort or smile improvement, our aim is to help you make
              informed decisions about your dental health.
            </p>

            {/* Approach highlights */}
            <div className="mt-8 grid gap-4 border-y border-[#DCE8E5] py-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6CA9A2]" />
                <p className="text-sm font-medium leading-6 text-[#001F3F]">
                  Understanding patient concerns
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6CA9A2]" />
                <p className="text-sm font-medium leading-6 text-[#001F3F]">
                  Explaining suitable treatment options
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <a
                href="tel:09326572053"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#001F3F] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#568D87]"
              >
                <CalendarCheck className="h-5 w-5" />
                Book a Dental Consultation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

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
          </div>
        </div>
      </div>
    </section>
  );
}
