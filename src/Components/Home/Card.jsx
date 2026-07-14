import React from "react";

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
    <div className="tm-card">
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

export default function TestimonialsMarquee({
  testimonials = defaultTestimonials,
  rows = 2,
}) {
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
