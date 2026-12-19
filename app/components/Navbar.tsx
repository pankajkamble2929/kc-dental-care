import Link from 'next/link';
import {
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  Home,
  Info,
  Stethoscope,
  Phone,
  Menu,
  X,
  ShieldCheck,
  ScanFace,
  Baby,
  Activity,
} from 'lucide-react';

/* DENTAL TREATMENTS */

const treatments = [
  {
    name: 'Dental Implants',
    description: 'Restore your natural-looking smile.',
    href: '#implants',
    icon: Activity,
  },
  {
    name: 'Root Canal Treatment',
    description: 'Gentle care for damaged teeth.',
    href: '#root-canal',
    icon: ShieldCheck,
  },
  {
    name: 'Teeth Whitening',
    description: 'A brighter, more confident smile.',
    href: '#whitening',
    icon: Sparkles,
  },
  {
    name: 'Cosmetic Dentistry',
    description: 'Enhance your smile aesthetics.',
    href: '#cosmetic',
    icon: ScanFace,
  },
  {
    name: 'Pediatric Dentistry',
    description: 'Gentle dental care for children.',
    href: '#pediatric',
    icon: Baby,
  },
];

/* CUSTOM DENTAL LOGO - INSPIRED BY YOUR REFERENCE */

function ToothLogo() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Navy tooth outline */}
      <path
        d="M29 12
        C17 12 10 21 12 34
        C14 47 24 58 24 70
        C24 82 28 91 35 91
        C43 91 44 67 52 67
        C60 67 61 91 69 91
        C77 91 81 81 82 70"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Upper right tooth curve */}
      <path
        d="M29 12
        C43 12 52 27 70 23
        C78 21 82 17 84 22
        C88 31 81 42 69 51"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Mint green flowing inner curve */}
      <path
        d="M24 37
        C27 23 39 24 49 31
        C56 35 62 35 69 32"
        stroke="#80B9B2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Mint green lower flowing curve */}
      <path
        d="M24 69
        C29 55 46 49 61 41"
        stroke="#80B9B2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Leaf */}
      <path
        d="M49 45
        C50 34 61 28 70 29
        C70 40 63 49 49 45Z"
        fill="#80B9B2"
      />

      <path
        d="M51 44 L65 32"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Medical cross */}
      <path
        d="M79 53 H86 V60 H93 V67 H86 V74 H79 V67 H72 V60 H79 Z"
        fill="#80B9B2"
      />
    </svg>
  );
}

/* REUSABLE NAVIGATION ITEM */

function NavItem({
  name,
  href,
  icon: Icon,
}: {
  name: string;
  href: string;
  icon: React.ElementType;
}) {
  return (
    <Link
      href={href}
      className="group/nav relative flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-slate-50 hover:text-[#001F3F]"
    >
      <Icon
        size={16}
        strokeWidth={1.8}
        className="text-slate-400 transition-colors duration-300 group-hover/nav:text-[#80B9B2]"
      />

      <span>{name}</span>

      <span className="absolute bottom-1.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#80B9B2] transition-all duration-300 group-hover/nav:w-1/2" />
    </Link>
  );
}

/* TREATMENT DROPDOWN ITEM */

function TreatmentItem({
  treatment,
}: {
  treatment: (typeof treatments)[number];
}) {
  const Icon = treatment.icon;

  return (
    <Link
      href={treatment.href}
      className="group/item flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-[#F2F7F7]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#001F3F] transition-all duration-300 group-hover/item:bg-[#001F3F] group-hover/item:text-white">
        <Icon size={19} strokeWidth={1.7} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#001F3F]">{treatment.name}</p>

        <p className="mt-1 text-xs text-slate-500">{treatment.description}</p>
      </div>

      <ArrowUpRight
        size={16}
        className="shrink-0 text-slate-300 transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#80B9B2]"
      />
    </Link>
  );
}

/* MAIN NAVBAR */

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/95 shadow-sm shadow-slate-900/3 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* BRAND LOGO */}

        <Link
          href="/"
          aria-label="KC Dental Care - Home"
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#001F3F] text-white shadow-lg shadow-[#001F3F]/15 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl">
            <ToothLogo />

            <Sparkles
              size={12}
              className="absolute -right-1 -top-1 text-[#80B9B2]"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-tight tracking-wide text-[#001F3F] sm:text-xl">
              KC Dental Care
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-slate-500">
              Beyond Beautiful Smiles
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-1 lg:flex">
          {/* HOME AND ABOUT */}

          <NavItem name="Home" href="/" icon={Home} />

          <NavItem name="About Us" href="#about" icon={Info} />

          {/* TREATMENTS - HOVER DROPDOWN */}

          <div className="group/treatments relative">
            <Link
              href="#treatments"
              className="flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-slate-50 hover:text-[#001F3F] group-hover/treatments:bg-slate-50 group-hover/treatments:text-[#001F3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80B9B2]"
            >
              <Stethoscope
                size={16}
                strokeWidth={1.8}
                className="text-slate-400 transition-colors group-hover/treatments:text-[#80B9B2]"
              />
              Treatments
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover/treatments:rotate-180"
              />
            </Link>

            {/* DROPDOWN PANEL */}

            <div className="invisible absolute left-1/2 top-full z-50 w-88 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover/treatments:visible group-hover/treatments:translate-y-0 group-hover/treatments:opacity-100 group-focus-within/treatments:visible group-focus-within/treatments:translate-y-0 group-focus-within/treatments:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-2xl shadow-[#001F3F]/10">
                {/* Dropdown Header */}

                <div className="mb-2 rounded-xl bg-[#001F3F] px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-[#80B9B2]" />

                    <p className="font-display text-sm font-bold text-white">
                      Our Treatments
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-slate-300">
                    Complete dental care for every smile.
                  </p>
                </div>

                {/* Treatment List */}

                <div className="flex flex-col gap-1">
                  {treatments.map((treatment) => (
                    <TreatmentItem key={treatment.name} treatment={treatment} />
                  ))}
                </div>

                {/* Explore All */}

                <Link
                  href="#treatments"
                  className="mt-2 flex items-center justify-center gap-2 border-t border-slate-100 py-3 text-xs font-bold text-[#001F3F] transition-colors hover:text-[#80B9B2]"
                >
                  Explore All Treatments
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* CONTACT */}

          <NavItem name="Contact" href="#contact" icon={Phone} />

          {/* APPOINTMENT CTA */}

          <Link
            href="#contact"
            className="group ml-3 flex items-center gap-2 rounded-full bg-[#001F3F] px-5 py-3 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#001F3F]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B355C] hover:shadow-xl"
          >
            <Sparkles size={15} className="text-[#80B9B2]" />
            Book Appointment
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* MOBILE NAVIGATION */}

        <details className="group/mobile relative lg:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 text-[#001F3F] transition-all duration-300 hover:border-[#001F3F] hover:bg-[#001F3F] hover:text-white [&::-webkit-details-marker]:hidden"
          >
            <Menu size={23} className="group-open/mobile:hidden" />

            <X size={23} className="hidden group-open/mobile:block" />
          </summary>

          {/* MOBILE DROPDOWN */}

          <div className="absolute right-0 top-14 z-50 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-[#001F3F]/15">
            {/* Mobile Brand */}

            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 px-2 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#001F3F] text-white">
                <ToothLogo />
              </div>

              <div>
                <p className="font-display text-sm font-bold text-[#001F3F]">
                  KC Dental Care
                </p>

                <p className="mt-1 text-[9px] uppercase tracking-widest text-slate-500">
                  Beyond Beautiful Smiles
                </p>
              </div>
            </div>

            {/* Home */}

            <NavItem name="Home" href="/" icon={Home} />

            {/* About */}

            <NavItem name="About Us" href="#about" icon={Info} />

            {/* Mobile Treatments */}

            <details className="group/mobile-treatment">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#001F3F] [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2">
                  <Stethoscope size={16} className="text-slate-400" />
                  Treatments
                </span>

                <ChevronDown
                  size={15}
                  className="transition-transform duration-300 group-open/mobile-treatment:rotate-180"
                />
              </summary>

              <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#80B9B2]/40 pl-3">
                {treatments.map((treatment) => (
                  <TreatmentItem key={treatment.name} treatment={treatment} />
                ))}
              </div>
            </details>

            {/* Contact */}

            <NavItem name="Contact" href="#contact" icon={Phone} />

            {/* Appointment Button */}

            <Link
              href="#contact"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#001F3F] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#001F3F]/15 transition-all hover:bg-[#0B355C]"
            >
              <Sparkles size={16} className="text-[#80B9B2]" />
              Book Appointment
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
