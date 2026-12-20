import Link from 'next/link';
import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';

/* CUSTOM DENTAL LOGO */

function ToothLogo() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className="h-12 w-12"
      aria-hidden="true"
    >
      <path
        d="M29 12 C17 12 10 21 12 34 C14 47 24 58 24 70 C24 82 28 91 35 91 C43 91 44 67 52 67 C60 67 61 91 69 91 C77 91 81 81 82 70"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M29 12 C43 12 52 27 70 23 C78 21 82 17 84 22 C88 31 81 42 69 51"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M24 37 C27 23 39 24 49 31 C56 35 62 35 69 32"
        stroke="#80B9B2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <path
        d="M24 69 C29 55 46 49 61 41"
        stroke="#80B9B2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <path d="M49 45 C50 34 61 28 70 29 C70 40 63 49 49 45Z" fill="#80B9B2" />

      <path
        d="M51 44 L65 32"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      <path
        d="M79 53 H86 V60 H93 V67 H86 V74 H79 V67 H72 V60 H79 Z"
        fill="#80B9B2"
      />
    </svg>
  );
}

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.745949740619!2d73.0932167!3d19.074904300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7eb5f9196511f%3A0xbe463f502d61a99!2sKC%20MULTISPECIALITY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1797700992184!5m2!1sen!2sin';

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=KC+MULTISPECIALITY+DENTAL+CLINIC+Taloja';

const clinicAddress =
  'Shop No. 4, Plot 48, Mahir Corner, Taloja Phase 1 Road, Opposite Parsik Bank, Sector 11, Taloja Panchanand, Taloja, Panvel, Maharashtra – 410208';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Meet Our Dentist', href: '#meet-dentist' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#001F3F] text-white">
      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr_1.2fr] lg:gap-16">
          {/* BRAND */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-white transition-colors group-hover:bg-white/15">
                <ToothLogo />
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-wide">
                  KC Dental Care
                </h2>

                <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#80B9B2]">
                  BEYOND BEAUTIFUL SMILES
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-slate-300">
              Your trusted dental clinic in Taloja Phase 1, providing
              personalised dental care to support healthy teeth, healthy gums
              and confident smiles.
            </p>

            <p className="mt-5 text-sm text-slate-300">
              Under the guidance of{' '}
              <span className="font-semibold text-white">
                Dr. Komal Chaware
              </span>
            </p>

            <a
              href="tel:09326572053"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#80B9B2] px-5 py-3.5 text-sm font-bold text-[#001F3F] transition-colors hover:bg-white"
            >
              <Phone className="h-4 w-4" />
              Call: 093265 72053
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-display text-xl font-semibold">Quick Links</h3>

            <div className="mt-6 h-0.5 w-12 bg-[#80B9B2]" />

            <ul className="mt-6 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  {link.href === '/' ? (
                    <Link
                      href="/"
                      className="group inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#80B9B2]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#80B9B2]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <h3 className="font-display text-xl font-semibold">
              Visit Our Clinic
            </h3>

            <div className="mt-6 h-0.5 w-12 bg-[#80B9B2]" />

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Clinic Address
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {clinicAddress}
                  </p>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#80B9B2] transition-colors hover:text-white"
                  >
                    Get Directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Clinic Timings
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Monday – Saturday
                    <br />
                    9:00 AM – 10:00 PM
                    <br />
                    Sunday – Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#80B9B2]" />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Phone Number
                  </p>

                  <a
                    href="tel:09326572053"
                    className="mt-2 inline-block text-sm text-slate-300 transition-colors hover:text-[#80B9B2]"
                  >
                    093265 72053
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GOOGLE MAP */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#80B9B2]">
                Find Us Easily
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold">
                Locate KC Dental Care in Taloja
              </h3>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#80B9B2] transition-colors hover:text-white"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="h-70 overflow-hidden rounded-2xl border border-white/10 sm:h-87.5 lg:h-95">
            <iframe
              src={mapEmbedUrl}
              title="KC Multispeciality Dental Clinic location in Taloja Phase 1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-center sm:px-8 md:flex-row md:items-center md:justify-between md:text-left lg:px-10">
          <p className="text-xs leading-6 text-slate-400">
            © 2026 KC Dental Care. All Rights Reserved.
          </p>

          {/* LEGAL LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="text-xs text-slate-400 transition-colors hover:text-[#80B9B2]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-xs text-slate-400 transition-colors hover:text-[#80B9B2]"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/disclaimer"
              className="text-xs text-slate-400 transition-colors hover:text-[#80B9B2]"
            >
              Disclaimer
            </Link>
          </div>

          <p className="text-xs text-slate-400">
            Caring for Your Smile, One Visit at a Time.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919326572053"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KC Dental Care on WhatsApp"
        className="whatsapp-float fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.93-5.35 11.93-11.93a11.8 11.8 0 0 0-3.49-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.3 1.27.48 1.7.61.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </footer>
  );
}
