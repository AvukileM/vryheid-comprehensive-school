"use client";
import { PageHero } from "@/components/shared/PageHero";

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="School Leadership"
        title="Leadership that guides the school community."
        description="Meet the current principal of Vryheid Comprehensive Secondary School."
      />

      <section className="section">
        <div className="container leadership-grid">
          <div className="picture-placeholder principal-placeholder">
            PICTURE GOES HERE
          </div>

          <div>
            <p className="eyebrow">Principal</p>
            <div className="section-heading">
              <h2>F.D. Maseko</h2>
              <div className="gold-line" />
              <p>
                F.D. Maseko is the current principal of Vryheid Comprehensive
                Secondary School.
              </p>            </div>
          </div>
        </div>
      </section>



      <style jsx>{`
        .leadership-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .principal-placeholder {
          min-height: 520px;
        }
        @media (max-width: 800px) {
          .leadership-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
