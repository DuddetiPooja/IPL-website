import { useState, useMemo } from "react";
import NewsCard from "../components/NewsCard";
import Reveal from "../components/Reveal";
import { news } from "../data/mockData";

const CATEGORIES = ["All", ...new Set(news.map((n) => n.category))];

export default function News() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return news.filter(
      (n) =>
        (category === "All" || n.category === category) &&
        n.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [category, query]);

  const featured = news[0];
  const latest = filtered.slice(1);
  const trending = news.slice(0, 5);

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <span className="eyebrow">SRH MEDIA</span>

          <h1
            className="hero-title"
            style={{ fontSize: "clamp(38px,5vw,62px)" }}
          >
            Latest Cricket News
          </h1>

          <p
            style={{
              color: "#bbb",
              maxWidth: 700,
              marginTop: 15,
              fontSize: 17,
            }}
          >
            Stay updated with Sunrisers Hyderabad, IPL, player news, match
            reports and exclusive behind-the-scenes content.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* FEATURED ARTICLE */}

          <Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr",
                gap: 30,
                background: "var(--surface)",
                borderRadius: 20,
                overflow: "hidden",
                marginBottom: 50,
              }}
            >
              <img
                src={featured.image}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  minHeight: 340,
                }}
              />

              <div style={{ padding: 35 }}>
                <span className="eyebrow">{featured.tag}</span>

                <h2
                  style={{
                    margin: "18px 0",
                    fontSize: 34,
                    lineHeight: 1.25,
                  }}
                >
                  {featured.title}
                </h2>

                <p
                  style={{
                    color: "#bfbfbf",
                    lineHeight: 1.8,
                  }}
                >
                  {featured.excerpt}
                </p>

                <div
                  style={{
                    marginTop: 25,
                    display: "flex",
                    gap: 18,
                    color: "#999",
                    fontSize: 14,
                  }}
                >
                  <span>{featured.date}</span>
                  <span>•</span>
                  <span>{featured.readTime}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* FILTER */}

          <div
            className="flex-between"
            style={{
              marginBottom: 35,
              gap: 20,
              flexWrap: "wrap",
            }}
          >
            <div className="scrollx">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`btn btn-sm ${
                    category === c ? "btn-primary" : "btn-outline"
                  }`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <input
              placeholder="Search cricket news..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                padding: "12px 20px",
                borderRadius: 999,
                background: "var(--surface)",
                color: "white",
                border: "1px solid var(--border)",
                minWidth: 260,
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2.4fr 1fr",
              gap: 40,
            }}
          >
            {/* NEWS GRID */}

            <div
              className="grid-auto"
              style={{
                gridTemplateColumns:
                  "repeat(auto-fill,minmax(320px,1fr))",
              }}
            >
              {latest.map((item, index) => (
                <Reveal key={item.id} delay={index * 50}>
                  <NewsCard item={item} />
                </Reveal>
              ))}
            </div>

            {/* TRENDING */}

            <aside>
              <h3
                style={{
                  color: "var(--orange)",
                  marginBottom: 25,
                }}
              >
                🔥 Trending
              </h3>

              {trending.map((item, i) => (
                <Reveal key={item.id} delay={i * 80}>
                  <div
                    style={{
                      display: "flex",
                      gap: 15,
                      marginBottom: 25,
                    }}
                  >
                    <div
                      style={{
                        color: "var(--orange)",
                        fontSize: 28,
                        fontWeight: 800,
                      }}
                    >
                      {i + 1}
                    </div>

                    <div>
                      <div
                        style={{
                          fontWeight: 700,
                          lineHeight: 1.5,
                          marginBottom: 5,
                        }}
                      >
                        {item.title}
                      </div>

                      <small
                        style={{
                          color: "#999",
                        }}
                      >
                        {item.date}
                      </small>
                    </div>
                  </div>
                </Reveal>
              ))}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
