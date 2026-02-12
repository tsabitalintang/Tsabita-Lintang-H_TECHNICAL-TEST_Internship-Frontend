import { useEffect, useMemo, useState } from "react";
import {
  FiAward,     // Quality
  FiClock,     // Urgency
  FiSettings,  // Service
  FiTarget,    // Achieving Goals
  FiSmile,     // Being Positive
  FiBriefcase, // Conducting worthwhile work
  FiUsers,     // Being easy to work with
} from "react-icons/fi";

const values = [
  { title: "Quality", icon: FiAward, color: "text-orange-500" },
  { title: "Urgency", icon: FiClock, color: "text-gray-600" },
  { title: "Service", icon: FiSettings, color: "text-orange-500" },
  { title: "Achieving Goals", icon: FiTarget, color: "text-gray-600" },
  { title: "Being Positive", icon: FiSmile, color: "text-orange-500" },
  { title: "Conducting worthwhile work", icon: FiBriefcase, color: "text-gray-600" },
  { title: "Being easy to work with", icon: FiUsers, color: "text-orange-500" },
];

export default function Values() {
  const [visibleCards, setVisibleCards] = useState(1);

  const track = useMemo(() => [...values, ...values], []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [activeBtn, setActiveBtn] = useState(null);

  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      setVisibleCards(window.innerWidth >= 1024 ? 4 : 1); // lg = 4, selain itu = 1
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("values");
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

  // auto-scroll
  useEffect(() => {
    const id = setInterval(() => {
      setIsAnimating(true);
      setActiveIndex((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeIndex === values.length) {
      const t = setTimeout(() => {
        setIsAnimating(false); // matikan animasi
        setActiveIndex(0);     // lompat ke awal

        requestAnimationFrame(() => setIsAnimating(true));
      }, 520);

      return () => clearTimeout(t);
    }
  }, [activeIndex]);

  const translatePercent = (activeIndex * 100) / visibleCards;

  const next = () => {
    setIsAnimating(true);
    setActiveIndex((prev) => prev + 1);
  };

  const prev = () => {
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + values.length) % values.length);
  };

  return (
    <section
      id="values"
      className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 py-24"
    >
      <div className="mx-auto w-full px-0">
        {/* Card putih besar */}
        <div className="bg-white rounded-[48px] px-6 sm:px-10 lg:px-16 py-16 shadow-xl text-center">
          <p
            className={`text-lg font-bold tracking-widest
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
          >
            WHAT WE ACHIEVE
          </p>

          <h2
            className={`mt-4 font-extrabold leading-tight text-3xl sm:text-4xl lg:text-5xl
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
            style={{ animationDelay: "140ms" }}
          >
            Our <span className="text-orange-500">Values</span>
          </h2>

          <p
            className={`mt-6 text-lg text-black/70 max-w-4xl mx-auto leading-relaxed
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
            style={{ animationDelay: "280ms" }}
          >
            Eight Bacus Call Centers LLC serves an array of verticals and offers solutions that apply to each customer, market and industry.
            We are known for being a world class telesales organization and for providing exceptional results through our expertise in the industry.
            Eight Bacus Call Centers LLC is solution focused. Our goal is to provide an excellent customer experience for each one of our clients and customers. We make it easy to do business with us.
          </p>

          {/* Slider */}
          <div
            className={`mt-16
            ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
            style={{ animationDelay: "420ms" }}
          >
            <div className="overflow-hidden">
              <div
                className="flex"
                style={{
                  transform: `translateX(-${translatePercent}%)`,
                  transition: isAnimating ? "transform 500ms ease-out" : "none",
                }}
              >
                {track.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className="w-full sm:w-1/2 lg:w-1/4 flex-shrink-0 px-4"
                    >
                      <div className="bg-gray-100 rounded-[32px] p-10 h-full">
                        <div className="h-24 w-24 mx-auto mb-6 flex items-center justify-center">
                          <Icon className={`text-7xl ${item.color}`} />
                        </div>
                        <h3 className="text-xl font-bold">{item.title}</h3>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* controls + dots */}
            <div className="mt-12 flex items-center justify-center gap-6">
              {/* Prev */}
              <button
                onClick={() => {
                  setActiveBtn("prev");
                  prev();
                  setTimeout(() => setActiveBtn(null), 250);
                }}
                className={`h-12 w-12 rounded-full border border-orange-500 
                transition-all duration-300 active:scale-95
                ${activeBtn === "prev"
                  ? "bg-orange-500 text-white"
                  : "bg-white text-orange-500"}`}
                aria-label="Previous"
              >
                ←
              </button>

              {/* Dots */}
              <div className="flex gap-3">
                {values.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsAnimating(true);
                      setActiveIndex(i);
                    }}
                    className={`h-3 w-3 rounded-full transition ${
                      i === activeIndex % values.length
                        ? "bg-orange-500"
                        : "bg-gray-300"
                    }`}
                    aria-label={`Go to item ${i + 1}`}
                  />
                ))}
              </div>

              {/* Next */}
              <button
                onClick={() => {
                  setActiveBtn("next");
                  next();
                  setTimeout(() => setActiveBtn(null), 250);
                }}
                className={`h-12 w-12 rounded-full border border-orange-500 
                transition-all duration-300 active:scale-95
                ${activeBtn === "next"
                  ? "bg-orange-500 text-white"
                  : "bg-white text-orange-500"}`}
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
