import { useMemo } from "react";

import logo1 from "../assets/logos/logo 1.jpg";
import logo2 from "../assets/logos/logo 2.jpg";
import logo3 from "../assets/logos/logo 3.jpg";
import logo4 from "../assets/logos/logo 4.jpg";
import logo5 from "../assets/logos/logo 5.jpg";
import logo6 from "../assets/logos/logo 6.jpeg";
import logo7 from "../assets/logos/logo 7.jpg";
import logo8 from "../assets/logos/logo 8.jpg";
import logo9 from "../assets/logos/logo 9.jpg";
import logo10 from "../assets/logos/logo 10.jpeg";
import logo11 from "../assets/logos/logo 11.jpg";
import logo12 from "../assets/logos/logo 12.jpeg";
import logo13 from "../assets/logos/logo 13.jpg";

export default function CompanyWeKeep() {
  const logos = useMemo(
    () => [
      { src: logo1, alt: "Logo 1" },
      { src: logo2, alt: "Logo 2" },
      { src: logo3, alt: "Logo 3" },
      { src: logo4, alt: "Logo 4" },
      { src: logo5, alt: "Logo 5" },
      { src: logo6, alt: "Logo 6" },
      { src: logo7, alt: "Logo 7" },
      { src: logo8, alt: "Logo 8" },
      { src: logo9, alt: "Logo 9" },
      { src: logo10, alt: "Logo 10" },
      { src: logo11, alt: "Logo 11" },
      { src: logo12, alt: "Logo 12" },
      { src: logo13, alt: "Logo 13" },
    ],
    []
  );

  const track = useMemo(() => [...logos, ...logos], [logos]); 

  return (
    <section className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 py-24">
      <div className="mx-auto w-full px-0">
        <div className="relative z-20 bg-white rounded-[32px] px-6 sm:px-10 lg:px-16 pt-16 pb-16 shadow-xl text-center -mb-32">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            The Company We Keep
          </h2>

          <p className="mt-6 text-lg text-black/70 max-w-4xl mx-auto leading-relaxed">
            Our team is active in a large number of telemarketing, call center and professional trade organizations, including the Professional Association for Customer Engagement (PACE), AA-ISP, and the ASAE.
            We are also affiliate members of the Energy Marketing and Customer Service (EMACS) group.
          </p>

          {/* Marquee logos */}
          <div className="mt-20 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />

            <div className="flex w-max animate-marquee">
              {track.map((logo, i) => (
                <div
                  key={i}
                  className="shrink-0 flex items-center justify-center px-12"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-24 sm:h-28 w-auto object-contain opacity-90"
                    draggable="false"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
