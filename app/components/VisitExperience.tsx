import {
  ArrowRight,
  ClipboardList,
  SearchCheck,
  MessageCircleHeart,
  Stethoscope,
  HeartPulse,
  CheckCircle2,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Share Your Dental Concerns',
    description:
      'Tell us about your dental problems, symptoms or smile-related concerns during your consultation.',
    icon: MessageCircleHeart,
    label: "Let's understand your needs",
  },
  {
    number: '02',
    title: 'Dental Examination',
    description:
      'We assess your oral health to understand the condition of your teeth and gums.',
    icon: SearchCheck,
    label: 'Understand your oral health',
  },
  {
    number: '03',
    title: 'Understand Your Treatment Options',
    description:
      'We explain the recommended treatment and discuss suitable options based on your dental condition.',
    icon: ClipboardList,
    label: 'Know your treatment options',
  },
  {
    number: '04',
    title: 'Begin Your Dental Care',
    description:
      'Once you understand the treatment plan, we proceed with the appropriate dental care.',
    icon: Stethoscope,
    label: 'Move ahead with your care',
  },
  {
    number: '05',
    title: 'Maintain Your Oral Health',
    description:
      'We encourage regular dental check-ups and good oral hygiene habits to help maintain long-term oral health.',
    icon: HeartPulse,
    label: 'Care for your smile',
  },
];

export default function VisitExperience() {
  return (
    <section
      id="visit-experience"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#80B9B2]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#001F3F]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-[#80B9B2]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#568D87]">
              Your Dental Visit Experience
            </span>
            <span className="h-px w-9 bg-[#80B9B2]" />
          </div>

          <p className="mb-5 text-sm leading-7 text-slate-600 sm:text-base">
            Knowing what to expect can make your dental visit easier. We keep
            the process simple and focused on your needs.
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
            A Comfortable and Clear
            <span className="mt-2 block text-[#6CA9A2]">
              Dental Care Journey in Taloja
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            From your first conversation to ongoing oral health care, understand
            the simple steps involved in your dental visit at KC Dental Care.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="relative hidden lg:block">
          {/* Connecting line */}
          <div className="absolute left-[10%] right-[10%] top-9 h-px bg-[#C9DEDA]" />

          <div className="relative grid grid-cols-5 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article key={step.number} className="group">
                  {/* Number circle */}
                  <div className="relative z-10 mb-8 flex h-18 w-18 items-center justify-center rounded-full border border-[#C9DEDA] bg-white text-[#001F3F] shadow-sm transition-all duration-300 group-hover:border-[#001F3F] group-hover:bg-[#001F3F] group-hover:text-white">
                    <span className="font-display text-xl font-semibold">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#568D87] transition-all duration-300 group-hover:bg-[#001F3F] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>

                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6CA9A2]">
                    Step {step.number}
                  </p>

                  <h3 className="mb-3 text-lg font-semibold leading-snug text-[#001F3F]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  <div className="mt-5 flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6CA9A2]" />
                    <span className="text-xs font-medium leading-5 text-slate-500">
                      {step.label}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile and tablet vertical timeline */}
        <div className="relative lg:hidden">
          <div className="absolute bottom-10 left-7 top-10 w-px bg-[#C9DEDA] sm:left-8" />

          <div className="space-y-9">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative grid grid-cols-[56px_1fr] gap-5 sm:grid-cols-[64px_1fr] sm:gap-6"
                >
                  {/* Timeline marker */}
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9DEDA] bg-white font-display text-lg font-semibold text-[#001F3F] shadow-sm sm:h-16 sm:w-16">
                    {step.number}
                  </div>

                  {/* Step content */}
                  <div className="rounded-2xl border border-[#E4EEEB] bg-[#F8FBFA] p-5 sm:p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#568D87]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6CA9A2]">
                      Step {step.number}
                    </p>

                    <h3 className="text-lg font-semibold leading-snug text-[#001F3F]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#568D87]">
                      <CheckCircle2 className="h-4 w-4" />
                      {step.label}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom message */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#001F3F] px-6 py-9 sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#80B9B2]">
                KC Dental Care · Taloja Phase 1
              </span>

              <h3 className="mt-3 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                Your comfort matters at every step.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Have a dental concern? Start with a consultation and understand
                your dental care options.
              </p>
            </div>

            <a
              href="tel:09326572053"
              className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#80B9B2] px-6 py-4 text-sm font-bold text-[#001F3F] transition-all duration-300 hover:bg-white"
            >
              Call 093265 72053
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
