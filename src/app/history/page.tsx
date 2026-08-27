"use client";
import { PageHero } from "@/components/shared/PageHero";

const milestones = [
  {
    year: "Late 1940s",
    title: "Early roots",
    text: "Public historical material traces the institution's earlier roots to the Evangelical Teachers Training College established by Swedish missionaries."
  },
  {
    year: "1962",
    title: "The school moves to the site",
    text: "Historical sources state that the Umphumulo school moved to the site in 1962."
  },
  {
    year: "1969",
    title: "Vryheid State Zulu High School",
    text: "The institution became known as Vryheid State Zulu High School, commonly referred to as “States”."
  },
  {
    year: "1992",
    title: "A new school campus",
    text: "A new school campus became operational."
  },
  {
    year: "1993",
    title: "Becoming a comprehensive school",
    text: "The institution became a comprehensive school."
  }
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Heritage"
        title="The story of a school and its community."
        description="The historical timeline below is based on publicly documented material and can be refined as additional information is verified with the school."
      />

      <section className="section">
        <div className="container history-layout">
          <div className="history-intro">
            <p className="eyebrow">A documented journey</p>
            <div className="section-heading">
              <h2>From earlier educational roots to Vryheid Comprehensive.</h2>
              <div className="gold-line" />
              <p>
                The school&apos;s history reflects decades of educational
                development in Vryheid. Its story includes changes in name,
                location and educational purpose over time.
              </p>
            </div>
          </div>

          <div className="timeline">
            {milestones.map((milestone) => (
              <article className="milestone" key={milestone.year}>
                <div className="year">{milestone.year}</div>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section heritage-image">
        <div className="container heritage-image-grid">
          <div className="picture-placeholder">PICTURE GOES HERE</div>
          <div>
            <p className="eyebrow">Historical Gallery</p>
            <div className="section-heading">
              <h2>Preserving the visual history of the school.</h2>
              <div className="gold-line" />
              <p>
                Historical photographs can be added to this section as they are
                sourced and approved by the school.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .history-layout {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 80px;
          align-items: start;
        }

        .timeline {
          border-left: 1px solid rgba(165,22,27,0.3);
          padding-left: 34px;
          display: grid;
          gap: 10px;
        }

        .milestone {
          position: relative;
          display: grid;
          grid-template-columns: 150px 1fr;
          gap: 24px;
          padding: 20px 0;
        }

        .milestone::before {
          content: "";
          position: absolute;
          width: 12px;
          height: 12px;
          left: -40px;
          top: 28px;
          border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 0 5px var(--cream);
        }

        .year {
          color: var(--red);
          font-weight: 900;
          letter-spacing: 0.08em;
        }

        .milestone h3 {
          margin: 0;
          font-family: var(--font-cinzel), Georgia, serif;
          font-size: 1.1rem;
        }

        .milestone p {
          margin: 10px 0 0;
          color: #5f5f5f;
          line-height: 1.75;
        }

        .heritage-image {
          background: #eee8da;
        }

        .heritage-image-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }

        @media (max-width: 850px) {
          .history-layout,
          .heritage-image-grid {
            grid-template-columns: 1fr;
          }

          .history-layout {
            gap: 40px;
          }
        }

        @media (max-width: 560px) {
          .milestone {
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .timeline {
            padding-left: 24px;
          }

          .milestone::before {
            left: -30px;
          }
        }
      `}</style>
    </>
  );
}
