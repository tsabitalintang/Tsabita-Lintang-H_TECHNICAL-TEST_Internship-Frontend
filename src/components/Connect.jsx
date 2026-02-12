import { useEffect, useState } from "react";
import { FiGlobe, FiPhone } from "react-icons/fi";

export default function Connect() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("connect");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) setShow(true);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
  <section id="connect" className="relative mt-20">
    <div className="absolute inset-x-0 bottom-0 h-40 bg-[#2c2c2c]" />

    <div className="relative w-full -mt-32 md:-mt-36 pb-0">
      <div
        className={`bg-white rounded-[56px] shadow-2xl 
        px-6 sm:px-10 lg:px-14 py-10 sm:py-12
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        transition-all duration-700 ease-out`}
      >
        <div className="grid gap-8 lg:grid-cols-2">
          {/* kiri */}
          <div
            className={`bg-[#efefef] rounded-[40px] p-10 sm:p-12
            transition-all duration-700 ease-out
            ${show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <p className="text-lg font-extrabold text-black/70">
              Have a project in mind?
            </p>

            <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight text-black">
              Let’s connect
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-black/70 max-w-md">
              We have three projects with this template and that is because we love
              the design, the large number of possibilities.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center shadow">
                  <FiGlobe className="text-orange-500 text-xl" />
                </div>
                <div className="text-xl font-extrabold text-black">ebccllc.com</div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-full bg-white flex items-center justify-center shadow">
                  <FiPhone className="text-orange-500 text-xl" />
                </div>
                <div className="text-xl font-extrabold text-black">
                  +971 5434 76408
                </div>
              </div>
            </div>
          </div>

          {/* kanan */}
          <div
            className={`bg-[#2c2c2c] rounded-[40px] p-10 sm:p-12 text-white
            transition-all duration-700 ease-out delay-200
            ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Send a message
            </h2>
            <p className="mt-3 text-white/80 text-lg">
              We’re here to answer any question you may have.
            </p>

            <form className="mt-10 space-y-8">
              <Field placeholder="Your name" />
              <Field placeholder="Your email" />
              <Field placeholder="Subject" />

              <div>
                <textarea
                  placeholder="Your message (optional)"
                  className="w-full bg-transparent text-white/90 placeholder:text-white/50
                  border-b border-white/35 focus:border-orange-500
                  outline-none py-4 resize-none min-h-[120px]"
                />
              </div>

              <button
                type="button"
                className="w-full h-14 rounded-full border-2 border-orange-500
                text-orange-500 font-extrabold text-lg
                hover:bg-orange-500 hover:text-white transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
);

}

function Field({ placeholder }) {
  return (
    <input
      placeholder={placeholder}
      className="w-full bg-transparent text-white/90 placeholder:text-white/50
      border-b border-white/35 focus:border-orange-500
      outline-none py-4"
    />
  );
}
