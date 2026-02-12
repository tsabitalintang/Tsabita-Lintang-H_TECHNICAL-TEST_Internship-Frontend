import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="pt-20">
      <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
        {/* Background full */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950" />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="min-h-[calc(100vh-5rem)] flex items-center py-16">
            <div className="max-w-4xl">
              <h1
                className={`text-white font-extrabold leading-[1.05]
                text-4xl sm:text-5xl lg:text-[52px]
                ${mounted ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
              >
                Your Trusted Partner in
              </h1>

                <h1
                className={`mt-2 text-orange-500 font-extrabold leading-[1.05]
                text-4xl sm:text-5xl lg:text-[52px]
                ${mounted ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
                style={{ animationDelay: "140ms" }}
                >
                Customer Support Excellence
                </h1>
                <p
                className={`mt-6 text-white/90 leading-relaxed
                text-base sm:text-lg max-w-[720px]
                ${mounted ? "animate-fadeUp" : "opacity-0 translate-y-4"}`}
                style={{ animationDelay: "280ms" }}
                >
                We specialize in outbound calls that connect, engage, and convert.
                With proven telemarketing strategies and skilled agents, we help your business
                generate leads, close deals, and grow faster — one call at a time.
                </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
