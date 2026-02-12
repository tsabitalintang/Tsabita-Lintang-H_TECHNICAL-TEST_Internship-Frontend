import { useEffect, useState } from "react";

export default function StepToSuccess() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("step-to-success");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) setShow(true);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="step-to-success" className="relative bg-gray-100 pb-24 sm:pb-32">
      <div className="absolute inset-x-0 top-0 h-[62%] bg-gray-100" />

      <div className="mx-auto max-w-[1400px] px-6">
        <div className="relative z-30 -top-16 sm:-top-20">
          {/* Card putih besar */}
          <div className="bg-white rounded-[56px] shadow-2xl px-8 sm:px-12 lg:px-16 py-14 sm:py-16">
            <p
              className={`text-black font-extrabold tracking-wide
              ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
            >
              THREE STEPS TO SUCCESS
            </p>

            <h2
              className={`mt-4 text-4xl sm:text-5xl font-extrabold leading-tight text-black
              ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
              style={{ animationDelay: "120ms" }}
            >
              Improve Your Bottom Line
            </h2>

            <p
              className={`mt-4 max-w-2xl text-lg text-black/70 leading-relaxed
              ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
              style={{ animationDelay: "220ms" }}
            >
              We have the tools and expertise needed to reduce your operating costs
              while improving key performance metrics important to your organization.
            </p>

            {/* 3 Cards */}
            <div className="mt-12 space-y-8">
              {/* 01 (kiri) */}
              <div
                className={`rounded-[36px] bg-orange-600 text-white px-8 sm:px-10 py-10 flex flex-col sm:flex-row sm:items-center items-start gap-6 sm:gap-8 shadow-xl
                ${show ? "animate-fadeLeft" : "opacity-0 -translate-x-6"}`}
                style={{ animationDelay: "320ms" }}
              >
                <div className="text-[88px] sm:text-[104px] font-extrabold leading-none text-black/25">
                  01
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    Request a Quote
                  </h3>
                  <p className="mt-3 text-lg text-white/90 leading-relaxed">
                    Let us know the challenges you’re facing and looking to address.
                  </p>
                </div>
              </div>

              {/* 02 (kanan) */}
              <div
                className={`rounded-[36px] bg-gray-100 text-black px-8 sm:px-10 py-10 flex flex-col sm:flex-row sm:items-center items-start gap-6 sm:gap-8 shadow-xl
                ${show ? "animate-fadeRight" : "opacity-0 translate-x-6"}`}
                style={{ animationDelay: "420ms" }}
              >
                <div className="text-[88px] sm:text-[104px] font-extrabold leading-none text-black/15">
                  02
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    Get a Customized Plan
                  </h3>
                  <p className="mt-3 text-lg text-black/70 leading-relaxed">
                    With the information we learn from you, we’ll craft a plan that
                    addresses your business needs.
                  </p>
                </div>
              </div>

              {/* 03 (kiri lagi) */}
              <div
                className={`rounded-[36px] bg-[#2c2c2c] text-white px-8 sm:px-10 py-10 flex flex-col sm:flex-row sm:items-center items-start gap-6 sm:gap-8 shadow-xl
                ${show ? "animate-fadeLeft" : "opacity-0 -translate-x-6"}`}
                style={{ animationDelay: "520ms" }}
              >
                <div className="text-[88px] sm:text-[104px] font-extrabold leading-none text-white/25">
                  03
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    Sit back &amp; relax!
                  </h3>
                  <p className="mt-3 text-lg text-white/85 leading-relaxed">
                    Have peace of mind knowing that we’ll work tirelessly to achieve
                    your business goals. We are driven to succeed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
