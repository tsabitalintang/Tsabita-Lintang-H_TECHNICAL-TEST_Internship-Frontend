import { FiPhone, FiGlobe } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[#2c2c2c] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-10">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* kiri */}
          <div>
            <div className="text-4xl font-extrabold tracking-wide">
              BACUS
              <span className="block text-base font-semibold text-white/75 -mt-1">
                Call Centers LLC
              </span>
            </div>

            <div className="mt-6 h-px w-full bg-white/15" />

            <p className="mt-6 text-sm leading-relaxed text-white/55 max-w-xl">
              These Terms will be applied fully and affect your use of this Website.
              By using this Website, you agree to accept all terms and conditions
              written in here. You must not use this Website if you disagree with any
              of these Website Standard Terms and Conditions.
            </p>
          </div>

          {/* MID: links */}
          <div className="lg:justify-self-center">
            <div className="grid gap-4 text-white/90">
              <a href="#home" className="hover:text-orange-500 transition">Home</a>
              <a href="#about" className="hover:text-orange-500 transition">About Us</a>
              <a href="#service" className="hover:text-orange-500 transition">Service</a>
              <a href="#contact" className="hover:text-orange-500 transition">Contact</a>
            </div>
          </div>

          {/* kanan */}
          <div className="lg:justify-self-end">
            <div className="grid gap-4 text-white/90">
              <a href="#terms" className="hover:text-orange-500 transition">
                Terms and Conditions
              </a>
              <a href="#privacy" className="hover:text-orange-500 transition">
                Privacy Policy
              </a>
            </div>

            <div className="mt-10 space-y-4 text-white/70">
              <div className="flex items-center gap-3">
                <FiGlobe className="text-orange-500" />
                <span>ebccllc.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-orange-500" />
                <span>+971 5434 76408</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-white/10" />
        <div className="mt-8 text-sm text-white/50">
          © {new Date().getFullYear()} BACUS Call Centers LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
