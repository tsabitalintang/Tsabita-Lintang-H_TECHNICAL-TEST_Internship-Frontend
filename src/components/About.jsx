import { useEffect, useState } from "react";

export default function About() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("about");
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        setShow(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="about" className="relative">
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950">
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <div className="bg-white rounded-[48px] px-6 sm:px-10 lg:px-16 py-16 shadow-xl">
            <h2
              className={`text-center font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight
              ${show ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
            >
              Hitting Your Sales Goals Should Feel{" "}
              <span className="text-orange-500">Effortless</span>
              <br />— With the Right Support.
            </h2>

            {/* Content */}
            <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div
                className={`transition-all duration-700 ease-out
                ${show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}`}
              >
                <div className="w-full overflow-hidden rounded-[32px]">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                    alt="Customer support"
                    className="h-[320px] w-full object-cover sm:h-[420px]"
                  />
                </div>
              </div>

              <div
                className={`text-black/80 text-base sm:text-lg leading-relaxed
                transition-all duration-700 ease-out
                ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"}`}
              >
                <p>
                  Achieving your sales and service targets takes more than just
                  effort — it demands strategy, focus, and the right team behind
                  you. We know your time is valuable, and chasing quotas or
                  solving every operational hiccup shouldn’t pull you away from
                  leading your business forward.
                </p>

                <p className="mt-8 font-bold text-black">
                  That’s where we come in.
                </p>

                <p className="mt-8">
                  With our expert telemarketing services, you’ll turn every
                  customer interaction into real opportunities — without
                  spreading your team thin. Let us handle the outreach,
                  follow-ups, and lead generation, so you can stay focused on
                  what truly matters: growing your business with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
