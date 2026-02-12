import { useEffect, useState } from "react";

export default function ServicePCI() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("service");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.75) setShow(true);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
    id="service"
    className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 text-white pt-24 pb-24"
    >

      <div className="mx-auto max-w-7xl px-6">
        {/* label kecil */}
        <p
          className={`text-white font-bold text-lg tracking-wide
          ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
        >
          PCI Level 1 Call Center
        </p>

        <div className="mt-6 grid gap-12 lg:grid-cols-5 lg:items-start">
          {/* kiri */}
          <div
            className={`lg:col-span-3
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
            style={{ animationDelay: "120ms" }}
          >
            <h2 className="text-4xl sm:text-4xl font-extrabold leading-tight">
              A PCI Level 1 Call Center Ensures
              <br />
              <span className="text-orange-500 mt-3 block">
                Credit Card Data is Secure
              </span>
            </h2>

            <div className="mt-10 space-y-8 text-white/85 text-base sm:text-lg leading-relaxed">
              <p>
                As a company, if you accept or process payment cards, the PCI Data
                Security Standards apply to you. If you take credit cards via inbound
                telemarketing, customer service or outbound telemarketing, you will
                need a PCI compliant call center, preferably a PCI Certified Level 1
                call center.
              </p>

              <p>
                It’s in the news continuously – consumer credit card data is hacked
                and stolen. In an effort to combat these threats, Visa, MasterCard,
                American Express, Discover and JCB created a set of standards known
                as the Payment Card Industry Data Security Standards (PCI DSS). PCI
                DSS is required for all entities that store, process, or transmit
                cardholder data, including call center vendors and outsourcers.
              </p>

              <p>
                These standards include technical and operational requirements for
                organizations accepting or processing payment transactions. PCI DSS
                helps a company to avoid potential severe penalties/fines or even
                lose their credit card processing arrangement if a breach were to
                occur.
              </p>
            </div>
          </div>

          {/* kanan */}
          <div
            className={`relative lg:col-span-2 lg:mt-24 transition-all duration-700 ease-out
            ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"}`}
            style={{ transitionDelay: "220ms" }}
            >
                
            {/* badge bulat */}
            <div className="absolute left-1/2 -top-10 -translate-x-1/2">
              <div className="h-24 w-24 rounded-full bg-white shadow-xl flex items-center justify-center overflow-hidden">
              </div>
            </div>

            {/* Card putih */}
            <div className="bg-white text-black rounded-[40px] pt-20 pb-14 px-10 shadow-2xl relative overflow-hidden">
              <p className="text-base sm:text-lg leading-relaxed text-black/80 text-center">
                <span className="font-bold text-black">8Bacus</span> has been a PCI
                Certified Level 1 Call Center since May 2013. Over the years, the
                PCI Security Standards Council continues to add requirements and
                controls to make cardholder data more secure. Even though these
                requirements, and therefore the recertification process, becomes
                more difficult to obtain, 8Bacus has successfully made the
                adjustments necessary to continue to be PCI Level 1 certified.
              </p>

              {/* garis orange tipis */}
              <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-orange-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
