import {
  ArrowUpRight,
  HeartHandshake,
  Stethoscope,
  ClipboardCheck,
  ShieldCheck,
  MapPin,
  UserRoundCheck,
  Sparkles,
} from 'lucide-react';

const reasons = [
  {
    number: '01',
    title: 'Personalised Treatment Approach',
    description:
      'We understand that no two patients have the same dental needs. We recommend treatments after assessing your individual oral health condition.',
    icon: HeartHandshake,
  },
  {
    number: '02',
    title: 'Comprehensive Dental Services',
    description:
      'From preventive dentistry to cosmetic treatments and oral surgery, we provide a range of dental care options at our Taloja clinic.',
    icon: Stethoscope,
  },
  {
    number: '03',
    title: 'Patient-Focused Consultations',
    description:
      'We take time to understand your concerns and explain the available treatment options so you can make informed decisions.',
    icon: ClipboardCheck,
  },
  {
    number: '04',
    title: 'Focus on Oral Health',
    description:
      'We believe regular dental check-ups and preventive care are essential for maintaining healthy teeth and gums.',
    icon: ShieldCheck,
  },
  {
    number: '05',
    title: 'Convenient Taloja Location',
    description:
      'Our clinic is located in Taloja Phase 1, making dental consultations more accessible for patients living in Taloja and nearby areas.',
    icon: MapPin,
  },
  {
    number: '06',
    title: 'Experienced Dental Guidance',
    description:
      'Under the guidance of Dr. Komal Chaware, we focus on understanding dental concerns and recommending appropriate care.',
    icon: UserRoundCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#001F3F] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#80B9B2]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Intro */}
        <div className="mb-16 max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-[#80B9B2]" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#A6D4CE]">
              The KC Dental Care Difference
            </span>
          </div>

          <p className="mb-5 max-w-7xl text-sm leading-7 text-slate-300 sm:text-base">
            The right dental clinic should make you feel comfortable from your
            first consultation. Here is what we focus on at KC Dental Care.
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
            Dental Care That Puts
            <span className="text-[#80B9B2]"> Your Comfort First </span>
            <span className="mt-1 text-2xl text-white sm:text-3xl lg:text-4xl">
              in Taloja
            </span>
          </h2>

          <p className="mt-6 max-w-7xl text-sm leading-8 text-slate-300 sm:text-base">
            We understand that visiting a dentist can feel stressful for some
            people. Our goal is to create a welcoming environment where patients
            can discuss their concerns and understand their treatment options.
          </p>
        </div>

        {/* Main content */}
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          {/* Left visual panel */}
          <div className="relative flex min-h-95 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-7 sm:p-9 lg:sticky lg:top-24 lg:min-h-125 lg:self-start">
            <div className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full border border-[#80B9B2]/20" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                <Sparkles className="h-8 w-8" />
              </div>

              <span className="mt-9 block text-xs font-semibold uppercase tracking-[0.2em] text-[#80B9B2]">
                Beyond Beautiful Smiles
              </span>

              <h3 className="mt-4 font-display text-3xl font-semibold leading-snug sm:text-4xl">
                More than
                <span className="block text-[#80B9B2]">dental treatment.</span>A
                better care experience.
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                At KC Dental Care, we believe good dentistry begins with
                listening, understanding and helping patients feel comfortable
                throughout their dental care journey.
              </p>
            </div>

            <div className="relative mt-10 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Your Dental Care Team
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Dr. Komal Chaware
              </p>
              <p className="mt-1 text-sm text-slate-400">
                KC Dental Care · Taloja Phase 1
              </p>
            </div>
          </div>

          {/* Reasons list */}
          <div className="grid gap-x-10 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article
                  key={reason.number}
                  className="group border-t border-white/15 py-7 sm:py-8"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[#80B9B2]/70">
                      {reason.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#80B9B2] transition-all duration-300 group-hover:border-[#80B9B2] group-hover:bg-[#80B9B2] group-hover:text-[#001F3F]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="max-w-xs text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#A6D4CE] sm:text-xl">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {reason.description}
                  </p>

                  <div className="mt-5 h-px w-10 bg-[#80B9B2]/50 transition-all duration-300 group-hover:w-16" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Looking for dental care that understands your needs? Get in touch
            with KC Dental Care to discuss your concerns.
          </p>

          <a
            href="tel:09326572053"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#80B9B2] px-6 py-3.5 text-sm font-bold text-[#001F3F] transition-all duration-300 hover:bg-white sm:self-auto"
          >
            Talk to Our Clinic
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
