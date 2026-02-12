import { useEffect, useMemo, useState } from "react";
import bgTestimonial from "../assets/reviewers/testimonial-bg.jpg";
import avatar1 from "../assets/reviewers/person1.jpg";
import avatar2 from "../assets/reviewers/person2.jpg";
import avatar3 from "../assets/reviewers/person3.jpg";
import avatar4 from "../assets/reviewers/person4.jpg";

const reviews = [
  {
    quote:
      "I would give 8Bacus five stars for each category if I could! I LOVE the testimonial.",
    name: "AGELLA MAXWELL",
    role: "CEO of Daring Independent",
    avatar: avatar1,
  },
  {
    quote:
      "Working with the 8Bacus team is a pleasure. Their mantra of intelligent urgency is impressive. Their pursuit of meeting my sales and customer service goals is always appreciated. If you need a B2B outsourced call center team, I highly recommend A.J., Ryan and the team at 8Bacus",
    name: "LI XINYI",
    role: "Quality Monitoring Specialist",
    avatar: avatar2,
  },
  {
    quote:
      "We are very pleased with the performance of the company an look forward to a long and prosperous relationship. Based on their outstanding performance, we are currently expanding ourr profram to target larger commercial roofs.",
    name: "KEVIN TAN WEI JIE",
    role: "Customer operations Leade",
    avatar: avatar3,
  },
  {
    quote:
      "From day 1, Angela and the team at 8Bacus have deonstrated ther commitment to quality. We rely on the 8Bacus team to conduct multiple call center programs pn an annual basis. In our busiest years, we had more than 100 diffrent programs running in markets around the United States. Their flexibility and attention to detail is second to none.",
    name: "ARUN RAJAN",
    role: "Quality Monitoring Specialist",
    avatar: avatar4,
  },
];

export default function Testimonials() {
  const [show, setShow] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeBtn, setActiveBtn] = useState(null);

  const [isAnimating, setIsAnimating] = useState(true);
  const track = useMemo(() => [...reviews, ...reviews], []);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("testimonials");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) setShow(true);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (activeIndex === reviews.length) {
      const t = setTimeout(() => {
        setIsAnimating(false);
        setActiveIndex(0);
        requestAnimationFrame(() => setIsAnimating(true));
      }, 520);

      return () => clearTimeout(t);
    }
  }, [activeIndex]);

  const next = () => {
    setIsAnimating(true);
    setActiveIndex((p) => p + 1);
  };

  const prev = () => {
    setIsAnimating(true);
    setActiveIndex((p) => (p - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
  const timer = setInterval(() => {
    setIsAnimating(true);
    setActiveIndex((p) => p + 1);
  }, 4500);

  return () => clearInterval(timer);
}, []);

  return (
    <section
      id="testimonials"
      className="relative -mt-[40rem] pt-[40rem] pb-72 min-h-[720px] z-0"
      style={{
        backgroundImage: `url(${bgTestimonial})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* kiri */}
          <div className={`${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}>
            <h2 className="text-white font-extrabold leading-tight text-5xl sm:text-6xl">
              Hear from
              <br />
              <span className="text-orange-500">happy customers.</span>
            </h2>

            <p className="mt-4 text-white/85 text-lg">What People Say About Us.</p>

            <div className="mt-10 flex gap-4">
              <button
                onClick={() => {
                  setActiveBtn("prev");
                  prev();
                  setTimeout(() => setActiveBtn(null), 250);
                }}
                className={`h-12 w-12 rounded-full border border-orange-500 transition-all duration-300 active:scale-95
                ${
                  activeBtn === "prev"
                    ? "bg-orange-500 text-white"
                    : "bg-transparent text-orange-500"
                }`}
                aria-label="Previous"
              >
                ←
              </button>

              <button
                onClick={() => {
                  setActiveBtn("next");
                  next();
                  setTimeout(() => setActiveBtn(null), 250);
                }}
                className={`h-12 w-12 rounded-full border border-orange-500 transition-all duration-300 active:scale-95
                ${
                  activeBtn === "next"
                    ? "bg-orange-500 text-white"
                    : "bg-transparent text-orange-500"
                }`}
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>

          {/* kanan */}
          <div
            className={`lg:justify-self-end ${
              show ? "animate-fadeRight" : "opacity-0 translate-x-6"
            }`}
            style={{ animationDelay: "140ms" }}
          >
            <div className="overflow-hidden rounded-[32px] sm:rounded-[40px] bg-white w-full max-w-[360px] sm:max-w-none mx-auto lg:mx-0 lg:w-[700px]">
              <div
                className="flex"
                style={{
                  transform: `translateX(-${activeIndex * 100}%)`,
                  transition: isAnimating ? "transform 520ms ease-in-out" : "none",
                }}
              >
                {track.map((r, i) => (
                  <div key={i} className="w-full flex-shrink-0">
                    <div className="bg-white rounded-[32px] sm:rounded-[40px] shadow-2xl px-6 sm:px-12 py-8 sm:py-12 text-center 
                    flex flex-col justify-between min-h-[360px] sm:min-h-[400px]">
                      <p className="text-base sm:text-xl leading-relaxed text-black/90 whitespace-normal break-words flex-1 flex items-center justify-center">
                        {r.quote}
                      </p>
                      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                        <div className="h-20 w-20 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-full overflow-hidden bg-gray-200">
                          {r.avatar ? (
                            <img
                              src={r.avatar}
                              alt={r.name}
                              className="h-full w-full object-cover"
                              draggable="false"
                            />
                          ) : null}
                        </div>

                        <div className="text-center sm:text-left">
                          <div className="text-lg sm:text-base font-extrabold text-orange-500">
                            {r.name}
                          </div>
                          <div className="text-base sm:text-sm font-semibold text-black">
                            {r.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
