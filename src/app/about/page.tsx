"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VCSS"
        title="A school with a proud educational identity."
        description="A school with a proud identity, documented heritage and a commitment to education."
      />

      <section className="section">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">Vryheid Comprehensive</p>
            <div className="section-heading">
              <h2>Education that enlightens.</h2>
              <div className="gold-line" />
              <p>
                The school crest carries the words “Education Enlightens”, a
                message that sits at the centre of the school&apos;s identity.
              </p>            </div>
          </div>
          <div className="picture-placeholder">PICTURE GOES HERE</div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <p className="eyebrow">Our Story</p>
          <div className="section-heading">
            <h2>Discover the heritage behind the school.</h2>
            <div className="gold-line" />
            <p>
              Publicly documented historical material traces the institution&apos;s
              roots through earlier educational institutions and its later
              development into Vryheid Comprehensive Secondary School.
            </p>
          </div>
          <Link href="/history" className="button button-gold">
            Explore Our History <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }

        .dark-section {
          background: #0b0b0b;
          color: white;
        }

        .dark-section :global(.section-heading) h2 {
          color: white;
        }

        .dark-section :global(.section-heading) p {
          color: #c6c6c6;
        }

        .dark-section :global(.button) {
          margin-top: 34px;
        }

        @media (max-width: 800px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
