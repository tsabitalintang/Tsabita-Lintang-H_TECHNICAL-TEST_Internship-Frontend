import { useEffect, useMemo, useState } from "react";
import {
  FiUserCheck,
  FiClipboard,
  FiHeadphones,
  FiBriefcase,
  FiRepeat,
  FiPhoneIncoming,
  FiAward,
  FiStar,
  FiLayers,
  FiCalendar
} from "react-icons/fi";

const services = [
  {
    title: "Qualified Sales Leads",
    body:
      "The experts at Quality Contact Solutions will help you by generating the highly qualified sales leads that will meet and exceed your expectations.",
    icon: FiUserCheck,
  },
  {
    title: "Consulting & Outsourced Telemarketing QA",
    body:
      "As call center experts, we can quickly and cost-effectively help you solve your most challenging problems. As industry experts, we know the telemarketing and call center regulations and how they apply to your business.",
    icon: FiClipboard,
  },
  {
    title: "Telemarketing Services",
    body:
      "With Telemarketing as a core competency, we understand that there are several factors that contribute to successfully outsourcing part or all of your business.",
    icon: FiHeadphones,
  },
  {
    title: "B2B Outbound Marketing",
    body:
      "If you are considering a telemarketing firm for B2B outbound marketing solutions, look no further. Quality Contact Solutions is your premier choice for B2B outbound marketing.",
    icon: FiBriefcase,
  },
  {
    title: "B2C Outbound Marketing",
    body:
      "Using outbound marketing has become a cost effective solution for organizations looking to increase sales with the help of outside expertise.",
    icon: FiRepeat,
  },
  {
    title: "Inbound Call Center",
    body:
      "We are experts at helping you create a staffing plan and forecast to ensure your calls are handled with minimum wait time and maximum customer experience.",
    icon: FiPhoneIncoming,
  },
  {
    title: "Telemarketing Lead Generation",
    body:
      "By utilizing our business to business lead generation services, your sales team is supplied with a steady stream of qualified leads to help you hit your sales goal.",
    icon: FiAward,
  },
  {
    title: "Shared & Dedicated Inbound Call Center",
    body:
      "Most shared programs will use a team of call center agents that are more experienced and have longer tenure with the inbound service agency.",
    icon: FiStar,
  },
  {
    title: "Blended Call Center",
    body:
      "At Quality Contact Solutions, 100% of our workstations have an omni-channel capability. In short, this means that the same workstation can seamlessly handle an inbound call, outbound call, email, text or chat.",
    icon: FiLayers,
  },
  {
    title: "Appointment Setting",
    body:
      "At Quality Contact Solutions, we understand that building a pipeline of new customers is essential to attaining sales goals. One of the common tacticts employed to secure these new customers is through Appointment Setting.",
    icon: FiLayers,
  },
];

export default function ServicesCards() {
  const [visibleCards, setVisibleCards] = useState(1);

  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("services-cards");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) setShow(true);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      setVisibleCards(window.innerWidth >= 1024 ? 3 : 1); 
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);


  const track = useMemo(() => [...services, ...services], []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [activeBtn, setActiveBtn] = useState(null);


  useEffect(() => {
    const id = setInterval(() => {
      setIsAnimating(true);
      setActiveIndex((prev) => prev + 1);
    }, 2800);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeIndex === services.length) {
      const t = setTimeout(() => {
        setIsAnimating(false);
        setActiveIndex(0);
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
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section
    id="services-cards"
    className="bg-gray-100 pt-40 pb-72"
  >
      <div className="mx-auto max-w-7xl px-6 text-center">
        {/* label */}
        <p
          className={`text-lg font-bold tracking-widest text-black/70
          ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
        >
          SERVICES
        </p>

        {/* heading */}
        <h2
          className={`mt-6 text-4xl sm:text-5xl font-extrabold leading-tight
          ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
          style={{ animationDelay: "120ms" }}
        >
          Business Call Center &amp; Telemarketing Services
          <br />
          <span className="text-orange-500">that achieve results</span>
        </h2>

        {/* desc */}
        <p
          className={`mt-8 max-w-4xl mx-auto text-lg leading-relaxed text-black/70
          ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
          style={{ animationDelay: "240ms" }}
        >
          <span className="font-semibold italic text-black">
            We exist because the world is driven by sales. We deliver exceptional
            results because our company culture is vibrant and alive.
          </span>{" "}
          We offer business call center &amp; telemarketing services to make the most
          of your contact center dollars. Quality Contact Solutions serves an array
          of verticals and offers solutions that apply to each customer, market, and
          industry.
        </p>

        {/* Slider */}
        <div
          className={`mt-16 ${show ? "animate-fadeUp" : "opacity-0 translate-y-6"}`}
          style={{ animationDelay: "360ms" }}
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
                    className="w-full lg:w-1/3 flex-shrink-0 px-4 flex"
                    >
                    <div className="bg-white rounded-[40px] p-10 shadow-xl h-full w-full flex flex-col">
                        <div className="h-24 w-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-[#fde7db]">
                        <Icon className="text-5xl text-orange-500" />
                        </div>

                        <h3 className="text-2xl font-extrabold leading-snug">
                        {item.title}
                        </h3>

                        <p className="mt-6 text-base sm:text-lg leading-relaxed text-black/70">
                        {item.body}
                        </p>
                    </div>
                    </div>
                );
                })}
            </div>
          </div>

        {/* controls + dots */}
        <div className="mt-12 flex items-center justify-center gap-6 relative z-30">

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
            {services.map((_, i) => (
            <button
                key={i}
                onClick={() => {
                setIsAnimating(true);
                setActiveIndex(i);
                }}
                className={`h-3 w-3 rounded-full transition ${
                i === activeIndex % services.length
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
    </section>
  );
}
