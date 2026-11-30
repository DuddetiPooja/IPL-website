import { useParams, Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import { players, gallery, videos } from "../data/mockData";

export default function PlayerProfile() {
  const { id } = useParams();

  const player = players.find((p) => p.id === id);

  if (!player) {
    return (
      <div className="container" style={{ padding: "120px 0" }}>
        <h2>Player Not Found</h2>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          padding: "80px 0",
          background: "#0a0a0a",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "420px 1fr",
            gap: "50px",
            alignItems: "center",
          }}
        >
          {/* Image */}
          <div>
            <img
              src={player.photo}
              alt={player.name}
              style={{
                width: "100%",
                maxHeight: "650px",
                objectFit: "contain",
                borderRadius: "16px",
              }}
            />
          </div>

          {/* Details */}
          <div>
            <div
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
                flexWrap: "wrap",
                marginBottom: "16px",
              }}
            >
              {player.tag && (
                <span className="tag tag-gold">
                  {player.tag}
                </span>
              )}

              {player.tag === "Captain" && (
                <span
                  style={{
                    background: "var(--orange)",
                    color: "#fff",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    fontSize: "12px",
                  }}
                >
                  SRH CAPTAIN
                </span>
              )}
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem,5vw,4.5rem)",
                marginBottom: "12px",
              }}
            >
              {player.name}
            </h1>

            <div
              style={{
                display: "flex",
                gap: "24px",
                flexWrap: "wrap",
                marginBottom: "28px",
                color: "#ccc",
              }}
            >
              <span>Jersey #{player.number}</span>
              <span>{player.country}</span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                gap: "16px",
                marginBottom: "24px",
              }}
            >
              <div className="card" style={{ padding: "16px" }}>
                <div className="text-muted">Role</div>
                <h4>{player.role}</h4>
              </div>

              <div className="card" style={{ padding: "16px" }}>
                <div className="text-muted">Batting Style</div>
                <h4>{player.battingStyle}</h4>
              </div>

              <div className="card" style={{ padding: "16px" }}>
                <div className="text-muted">Bowling Style</div>
                <h4>{player.bowlingStyle}</h4>
              </div>
            </div>

            <p
              className="text-muted"
              style={{
                lineHeight: 1.8,
                fontSize: "15px",
                marginBottom: "24px",
              }}
            >
              {player.bio}
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <a
                href={player.instagram || "#"}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Instagram
              </a>

              <a
                href={player.twitter || "#"}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                X / Twitter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Career Statistics"
              title="Performance Dashboard"
            />
          </Reveal>

          <div className="grid-auto">
            <div className="card stat-card">
              <div className="stat-card-value">
                {player.matches}
              </div>
              <div className="stat-card-label">
                Matches
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-card-value">
                {player.runs}
              </div>
              <div className="stat-card-label">
                Runs
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-card-value">
                {player.wickets}
              </div>
              <div className="stat-card-label">
                Wickets
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-card-value">
                {player.strikeRate}
              </div>
              <div className="stat-card-label">
                Strike Rate
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-card-value">
                {player.economy || "-"}
              </div>
              <div className="stat-card-label">
                Economy
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trend */}
      <section
        className="section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Performance Analytics"
              title="Season Trend"
            />
          </Reveal>

          <div className="card" style={{ padding: "30px" }}>
            <svg
              viewBox="0 0 600 200"
              width="100%"
              height="220"
            >
              <polyline
                fill="none"
                stroke="var(--orange)"
                strokeWidth="4"
                points="
                  0,160
                  100,130
                  200,140
                  300,85
                  400,110
                  500,60
                  600,80
                "
              />

              {[160, 130, 140, 85, 110, 60, 80].map(
                (y, i) => (
                  <circle
                    key={i}
                    cx={i * 100}
                    cy={y}
                    r="6"
                    fill="orange"
                  />
                )
              )}
            </svg>

            <p
              className="text-muted"
              style={{ marginTop: "10px" }}
            >
              Recent impact trend visualization
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Career"
              title="Timeline"
            />
          </Reveal>

          <div
            style={{
              borderLeft: "2px solid var(--orange)",
              paddingLeft: "24px",
            }}
          >
            {(player.career || []).map((item, index) => (
              <Reveal key={index}>
                <div
                  style={{
                    marginBottom: "24px",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "-30px",
                      top: "6px",
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: "var(--orange)",
                    }}
                  />

                  <div
                    className="eyebrow"
                    style={{ marginBottom: "6px" }}
                  >
                    {item.year}
                  </div>

                  <div>{item.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        className="section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Photos"
              title="Gallery"
            />
          </Reveal>

          <div className="gallery-grid">
            {gallery.slice(0, 6).map((g) => (
              <div
                key={g.id}
                className="gallery-item"
              >
                <img
                  src={g.image}
                  alt={g.category}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Media"
              title="Videos"
            />
          </Reveal>

          <div className="scrollx">
            {videos.slice(0, 4).map((v) => (
              <div
                key={v.id}
                style={{ width: 320 }}
                className="card video-card"
              >
                <div className="video-card-thumb">
                  <img
                    src={v.thumb}
                    alt={v.title}
                  />
                  <div className="video-play">
                    <span>▶</span>
                  </div>
                </div>

                <div className="video-card-body">
                  <div className="video-card-title">
                    {v.title}
                  </div>

                  <p
                    className="text-muted"
                    style={{
                      marginTop: "6px",
                      fontSize: "13px",
                    }}
                  >
                    {v.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "40px" }}>
            <Link
              to="/squad"
              className="btn btn-outline"
            >
              ← Back To Squad
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}