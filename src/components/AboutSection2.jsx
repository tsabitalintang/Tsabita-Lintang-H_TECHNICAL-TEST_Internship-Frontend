import { useEffect, useState } from "react";

const items = [
  {
    title: "B2B Outbound Marketing",
    body:
      "If you are considering a telemarketing firm for B2B outbound marketing solutions, look no further. Eight Bacus Call Centers LLC is your premier choice for B2B outbound marketing.",
  },
  {
    title: "B2C Outbound Marketing",
    body:
      "We help brands connect with customers through tailored outbound campaigns designed to increase conversions and improve customer satisfaction.",
  },
  {
    title: "TCPA Call Center Consulting",
    body:
      "Guidance and best practices to help your call center align with compliance requirements and reduce operational risk.",
  },
  {
    title: "Outsourced Telemarketing QA",
    body:
      "Quality assurance services to keep scripts, calls, and outcomes consistent—improving performance over time.",
  },
];

export default function AboutSection2() {
  const [openIndex, setOpenIndex] = useState(0);

  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("about-2");
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.75) {
        setShow(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
    id="about-2"
    className="bg-gradient-to-b from-black via-black to-black pt-16 pb-24"
    >
    <div className="mx-auto max-w-7xl px-6">
        {/* Label */}
        <p
        className={`text-center text-white font-bold tracking-[0.25em] uppercase
        text-sm sm:text-lg
        ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
        >
        ABOUT US
        </p>

        {/* Heading */}
        <h2
          className={`mt-6 text-center font-extrabold leading-tight text-white
          text-3xl sm:text-4xl lg:text-5xl
          ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
          style={{ animationDelay: "120ms" }}
        >
          We deliver{" "}
          <span className="text-orange-500">exceptional call center sales</span>{" "}
          results
        </h2>

        {/* Grid 2 kolom */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* kiri */}
          <div
            className={`text-white/80 text-base sm:text-lg leading-relaxed space-y-8
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
            style={{ animationDelay: "240ms" }}
          >
            <p>
              Eight Bacus Call Centers LLC provides quality call center solutions
              that achieve sales results. We exist because the world is driven by
              sales. We deliver exceptional results because our company culture
              is vibrant and alive.
            </p>

            <p>
              We offer the solutions and services to make the most of your
              contact center dollars. We specialize in:
            </p>
          </div>

          {/* kanan */}
          <div
            className={`${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
            style={{ animationDelay: "360ms" }}
          >
            <div className="space-y-4">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={item.title} className="border-b border-white/15 pb-4">
                    <button
                      className="w-full flex items-center justify-between text-left"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span className="text-white font-bold text-lg sm:text-xl">
                        {item.title}
                      </span>

                      <span className="text-white/80 text-2xl leading-none">
                        {isOpen ? "✕" : "⌄"}
                      </span>
                    </button>

                    {/* animasi buka/tutup */}
                    <div
                      className={`grid transition-all duration-300 ease-out
                      ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-white/75 text-base sm:text-lg leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
