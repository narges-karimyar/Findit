import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Products from "../../Data/Homeprodacts";
const faqs = [
  {
    question: "How do I start the process of buying a home?",
    answer:
      "Simply reach out to us for a consultation. We'll discuss your goals, budget, and preferences, then guide you step by step.",
  },
  {
    question: "Do I need to get pre-approved for a mortgage first?",
    answer:
      "It's not required to start, but pre-approval helps you know your budget and makes offers stronger.",
  },
  {
    question: "What types of properties do you specialize in?",
    answer:
      "We work with apartments, condos, houses, and villas across a range of budgets and locations.",
  },
  {
    question: "How long does the buying process usually take?",
    answer:
      "It varies, but most clients close within 30–60 days once an offer is accepted.",
  },
  {
    question: "Do you assist with selling properties as well?",
    answer:
      "Yes, we handle both buying and selling, including listing, marketing, and negotiations.",
  },
];
const defaultTestimonials = [
  {
    title: "A Seamless Journey",
    quote:
      "Smooth and professional service. They guided us through every step and made buying our first home feel effortless.",
    name: "Anna V.",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    title: "Trusted Expertise",
    quote:
      "Incredible knowledge of the market. They showed us the best options and secured a property beyond our expectations.",
    name: "Lucas G.",
    image: "https://i.pravatar.cc/100?img=2",
  },
  {
    title: "Support You Can Rely On",
    quote:
      "Truly dedicated and reliable. From the first meeting to closing, their support made the entire process stress-free.",
    name: "Mia F.",
    image: "https://i.pravatar.cc/100?img=3",
  },
  {
    title: "Exceptional Service",
    quote:
      "Every detail was handled with care. Their team made us feel confident and informed during the whole process.",
    name: "David S.",
    image: "https://i.pravatar.cc/100?img=4",
  },
  {
    title: "Stress-Free Experience",
    quote:
      "Buying a home seemed overwhelming, but their guidance made it easy, clear, and enjoyable from start to finish.",
    name: "Olivia C.",
    image: "https://i.pravatar.cc/100?img=5",
  },
  {
    title: "Above and Beyond",
    quote:
      "They went the extra mile to find us the perfect home and ensured everything went smoothly, exceeding our expectations.",
    name: "Peter R.",
    image: "https://i.pravatar.cc/100?img=6",
  },
];

function Card({ item }) {
  return (
    <div className="tm-card ">
      <p className="tm-title">{item.title}</p>
      <p className="tm-quote">&ldquo;{item.quote}&rdquo;</p>
      <div className="tm-person">
        <img src={item.image} alt={item.name} className="tm-avatar" />
        <span className="tm-name">{item.name}</span>
      </div>
    </div>
  );
}

function Row({ items, direction = "left", speed = 40 }) {
  const looped = [...items, ...items];

  return (
    <div className="tm-row-viewport">
      <div
        className={`tm-track ${direction === "right" ? "tm-track-reverse" : ""}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {looped.map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

function TestimonialsMarquee({ testimonials = defaultTestimonials, rows = 2 }) {
  const groups = Array.from({ length: rows }, (_, i) =>
    testimonials.filter((_, idx) => idx % rows === i),
  );

  return (
    <div className="tm-wrapper bg-[#f5f5f5]">
      <style>{`
        .tm-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow: hidden;
          padding: 32px 0;
        }
        .tm-wrapper::before,
        .tm-wrapper::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 80px;
          z-index: 2;
          pointer-events: none;
        }
        .tm-wrapper::before {
          left: 0;
          background: linear-gradient(to right, #f5f5f5, rgba(245,245,245,0));
        }
        .tm-wrapper::after {
          right: 0;
          background: linear-gradient(to left, #f5f5f5, rgba(245,245,245,0));
        }
        .tm-row-viewport {
          overflow: hidden;
          width: 100%;
        }
        .tm-track {
          display: flex;
          gap: 20px;
          width: max-content;
          animation-name: tm-scroll-left;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .tm-track-reverse {
          animation-name: tm-scroll-right;
        }
        .tm-row-viewport:hover .tm-track {
          animation-play-state: paused;
        }
        @keyframes tm-scroll-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes tm-scroll-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .tm-card {
          flex: 0 0 auto;
          width: 320px;
          background: #fff;
          border: 1px solid #ececec;
          border-radius: 16px;
          padding: 24px;
          box-sizing: border-box;
        }
        .tm-title {
          font-weight: 600;
          font-size: 16px;
          margin: 0 0 10px;
          color: #111;
        }
        .tm-quote {
          font-size: 14px;
          line-height: 1.6;
          color: #555;
          margin: 0 0 20px;
        }
        .tm-person {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .tm-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
        }
        .tm-name {
          font-size: 14px;
          font-weight: 500;
          color: #111;
        }
        @media (prefers-reduced-motion: reduce) {
          .tm-track {
            animation: none;
          }
        }
      `}</style>

      {groups.map((group, i) => (
        <Row
          key={i}
          items={group}
          direction={i % 2 === 0 ? "left" : "right"}
          speed={40 + i * 10}
        />
      ))}
    </div>
  );
}

function About() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-9 py-1 mt-50">
        <div>
          <p>About us</p>
          <h1 className="text-2xl lg:text-6xl w-150 ">
            Building dreams, one home at a time
          </h1>
        </div>

        <div className="mt-4 w-80  lg:ml-60">
          <p>
            We're more than real estate agents — we're your trusted partners,
            helping you find the right property with confidence and ease.
          </p>
          <button className="pt-1 pb-1 px-3 py-3 bg-black text-white rounded-4xl mt-3">
            contact
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 px-9 py-1 mt-20">
        <div className="min-w-0">
          <img
            src={Products[34].image}
            alt={Products[34].name}
            className="h-auto w-100 rounded-2xl"
          />
        </div>
        <div className="min-w-0">
          <img
            src={Products[35].image}
            alt={Products[35].name}
            className="h-146 w-200 rounded-2xl"
          />
        </div>
      </div>

      <div className=" grid grid-cols-1 md:grid-cols-3 gap-5 py-5 mt-20 ">
        <div className="p-10  ">
          <h1 className="text-4xl pb-3">$150M+</h1>
          <p>
            <b>Properties sold</b>
          </p>
          <p>
            Over $150M in sales, helping clients find homes and investments with
            ease and confidence.
          </p>
        </div>
        <div className="p-10  border-l border-gray-200 ">
          <h1 className="text-4xl pb-3">500+</h1>
          <p>
            <b>Happy clients</b>
          </p>
          <p>
            More than 500 satisfied clients trust us to make their real estate
            journey smooth and successful.
          </p>
        </div>
        <div className="p-6 border-l border-gray-200  ">
          <h1 className="text-4xl pb-3">20+</h1>
          <p>
            <b>Years of expertise</b>
          </p>
          <p>
            Over 20 years of experience guiding clients with market insight and
            professional advice.
          </p>
        </div>
      </div>
      <div className=" px-20 mt-60">
        <div>
          <p>FAQ</p>
          <h1 className="text-2xl lg:text-4xl w-150 ">
            Frequently Asked Questions
          </h1>
        </div>
        <div className="mt-4 w-150">
          <p>
            Got questions? We've answered some of the most common ones to guide
            you through your real estate journey.
          </p>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-start items-start gap-6  py-20 px-20  ">
        <img
          src={Products[33].image}
          alt={Products[33].name}
          className="h-150 w-110 rounded-2xl shrink-0"
        />

        <div className="divide-y divide-[#3a3a30] w-fit  text-start ">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-5">
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-base md:text-lg text-black font-medium">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center text-black"
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm md:text-base text-[#030303] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <TestimonialsMarquee />
    </>
  );
}

export default About;
