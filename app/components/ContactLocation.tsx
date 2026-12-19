import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Navigation,
  Stethoscope,
  ExternalLink,
} from 'lucide-react';

const clinicAddress =
  'Shop No. 4, Plot 48, Mahir Corner, Taloja Phase 1 Road, Opposite Parsik Bank, Sector 11, Taloja Panchanand, Taloja, Panvel, Maharashtra 410208';

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  clinicAddress,
)}`;

export default function ContactLocation() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#80B9B2]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#001F3F]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section introduction */}
        <div className="mb-14 max-w-7xl">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-[#80B9B2]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#568D87]">
              Contact & Location
            </span>
          </div>

          <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
            Your journey towards better oral health can start with a simple
            conversation. Visit KC Dental Care for your dental consultation.
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight text-[#001F3F] sm:text-3xl lg:text-4xl">
            Visit KC Dental Care
            <span className="mt-2 text-[#6CA9A2]">
              Your Dental Clinic in Taloja
            </span>
          </h2>

          <p className="mt-5 max-w-7xl text-sm leading-8 text-slate-600 sm:text-base">
            Looking for a dental clinic in Taloja Phase 1 for your next dental
            check-up or treatment? We welcome patients who want to take better
            care of their teeth and gums.
          </p>

          <p className="mt-3 max-w-7xl text-sm leading-8 text-slate-600 sm:text-base">
            Our clinic is conveniently located in Sector 11, Taloja, opposite
            Parsik Bank. Get in touch with us to enquire about dental
            consultations and appointments.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-10">
          {/* Map */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E1EBE8] bg-[#F7FAF9]">
            <div className="h-87.5 w-full overflow-hidden rounded-2xl sm:h-105 lg:h-full lg:min-h-130">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.745949740619!2d73.0932167!3d19.074904300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7eb5f9196511f%3A0xbe463f502d61a99!2sKC%20MULTISPECIALITY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1797700992184!5m2!1sen!2sin"
                title="KC Multispeciality Dental Clinic location in Taloja Phase 1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E1EBE8] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-sm font-semibold text-[#001F3F]">
                  Find us in Taloja
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Opposite Parsik Bank, Sector 11
                </p>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#001F3F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#568D87]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Contact information */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#001F3F] p-7 text-white sm:p-9 lg:p-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#80B9B2]">
                KC Dental Care
              </span>

              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                We would love
                <span className="block text-[#80B9B2]">to hear from you.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Have a dental concern or planning your next dental visit?
                Contact our clinic to enquire about consultations and
                appointments.
              </p>

              {/* Contact details */}
              <div className="mt-9 space-y-7">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Clinic Address
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      Shop No. 4, Plot 48, Mahir Corner, Taloja Phase 1 Road,
                      Opposite Parsik Bank, Sector 11, Taloja Panchanand,
                      Taloja, Panvel, Maharashtra – 410208.
                    </p>

                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#A6D4CE] hover:text-white"
                    >
                      View on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">Call Us</p>
                    <a
                      href="tel:09326572053"
                      className="mt-2 inline-block text-lg font-semibold text-[#A6D4CE] transition-colors hover:text-white"
                    >
                      093265 72053
                    </a>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                    <Clock3 className="h-5 w-5" />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">
                      Clinic Timings
                    </p>

                    <div className="mt-3 flex justify-between gap-4 text-sm">
                      <span className="text-slate-300">Monday – Saturday</span>
                      <span className="font-medium text-white">
                        9 AM – 10 PM
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between gap-4 text-sm">
                      <span className="text-slate-300">Sunday</span>
                      <span className="font-medium text-[#A6D4CE]">Closed</span>
                    </div>
                  </div>
                </div>

                {/* Dentist */}
                <div className="flex gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#80B9B2]/15 text-[#A6D4CE]">
                    <Stethoscope className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">Dentist</p>
                    <p className="mt-2 text-sm text-slate-300">
                      Dr. Komal Chaware
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to action */}
            <div className="mt-10 border-t border-white/10 pt-7">
              <a
                href="tel:09326572053"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-xl bg-[#80B9B2] px-5 py-4 text-sm font-bold text-[#001F3F] transition-all duration-300 hover:bg-white"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-5 w-5" />
                  Call KC Dental Care
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Closing brand statement */}
        <div className="mt-14 text-center">
          <div className="mx-auto mb-5 h-px w-16 bg-[#80B9B2]" />

          <p className="font-display text-xl font-semibold leading-relaxed text-[#001F3F] sm:text-2xl">
            KC Dental Care – Caring for Your Smile,
            <span className="block text-[#6CA9A2]">One Visit at a Time.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
