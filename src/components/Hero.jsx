import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import patCummins from "../assets/players/pat-cummins.png";
import travisHead from "../assets/players/travis-head.png";
import abhishekSharma from "../assets/players/abhishek-sharma.png";

const SLIDES = [
  {
    eyebrow: "OUR CAPTAIN",
    pill: "+ CAPTAIN",
    title: "Pat Cummins. Leads From The Front.",
    sub: "The Australian World Cup-winning captain inspires Sunrisers Hyderabad with fearless leadership, precision pace, and unmatched determination.",
    image: patCummins,
    primary: { label: "View Profile", to: "/squad/pat-cummins" },
    secondary: { label: "View Squad", to: "/squad" },
  },

  {
    eyebrow: "POWER OPENER",
    pill: "+ BATSMAN",
    title: "Travis Head. Fearless Cricket.",
    sub: "An explosive opening batter capable of changing the course of a match in just a few overs with fearless stroke play.",
    image: travisHead,
    primary: { label: "View Profile", to: "/squad/travis-head" },
    secondary: { label: "View Squad", to: "/squad" },
  },

  {
    eyebrow: "RISING STAR",
    pill: "+ ALL-ROUNDER",
    title: "Abhishek Sharma. Future Of SRH.",
    sub: "A fearless young all-rounder delivering explosive batting, useful spin bowling, and electrifying performances for the Orange Army.",
    image: abhishekSharma,
    primary: { label: "View Profile", to: "/squad/abhishek-sharma" },
    secondary: { label: "View Squad", to: "/squad" },
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-content">
            {slide.pill && (
              <span className="hero-pill">
                {slide.pill}
              </span>
            )}

            <div className="hero-eyebrow">
              {slide.eyebrow}
            </div>

            <h1 className="hero-title">
              {slide.title}
            </h1>

            <p className="hero-sub">
              {slide.sub}
            </p>

            <div className="hero-cta">
              <Link
                to={slide.primary.to}
                className="btn btn-primary"
              >
                {slide.primary.label}
              </Link>

              <Link
                to={slide.secondary.to}
                className="btn btn-outline"
              >
                {slide.secondary.label}
              </Link>
            </div>
          </div>

          <div className="hero-player">
            <img
              src={slide.image}
              alt={slide.title}
            />
          </div>
        </div>
      </div>

      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <div className="hero-arrows">
        <button
          onClick={() =>
            setIndex((index - 1 + SLIDES.length) % SLIDES.length)
          }
        >
          ‹
        </button>

        <button
          onClick={() =>
            setIndex((index + 1) % SLIDES.length)
          }
        >
          ›
        </button>
      </div>
    </section>
  );
}