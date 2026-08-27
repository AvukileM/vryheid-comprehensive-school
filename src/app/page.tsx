"use client";
import Link from "next/link";
import { ArrowRight, BookOpen, History, Users } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Vryheid, KwaZulu-Natal</p>
            <h1>
              Education that
              <span> enlightens.</span>
            </h1>
            <p className="hero-text">
              Welcome to Vryheid Comprehensive Secondary School — a school with
              a proud educational heritage and a commitment to helping learners
              build meaningful futures.
            </p>
            <div className="hero-actions">
              <Link href="/about" className="button button-gold">
                Discover Our School <ArrowRight size={16} />
              </Link>
              <Link href="/history" className="button button-outline">
                Explore Our History
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="crest-orbit">
              <img
                src="/images/branding/vcss-crest.png"
                alt="Vryheid Comprehensive Secondary School crest"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="identity section">
        <div className="container identity-grid">
          <div className="picture-placeholder">PICTURE GOES HERE</div>

          <div>
            <p className="eyebrow">Our School</p>
            <div className="section-heading">
              <h2>A proud heritage. A future-focused education.</h2>
              <div className="gold-line" />
              <p>
                Vryheid Comprehensive Secondary School carries a long history
                of education in Vryheid. Our identity is reflected in the
                values of learning, growth and opportunity.
              </p>
              <p>
                As the school website develops, verified information about the
                school&apos;s academic programmes, learner life and achievements
                will be added directly from official school sources.
              </p>
            </div>
            <Link href="/about" className="text-link">
              Learn more about our school <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="explore section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore</p>
            <h2>Discover Vryheid Comprehensive</h2>
            <div className="gold-line" />
          </div>

          <div className="explore-grid">
            <Link href="/about" className="feature-card">
              <BookOpen size={26} />
              <h3>About Us</h3>
              <p>Learn about the school and the identity that guides us.</p>
              <span><ArrowRight size={16} /></span>
            </Link>

            <Link href="/history" className="feature-card">
              <History size={26} />
              <h3>Our History</h3>
              <p>Explore the documented story and heritage of the institution.</p>
              <span><ArrowRight size={16} /></span>
            </Link>

            <Link href="/leadership" className="feature-card">
              <Users size={26} />
              <h3>Leadership</h3>
              <p>Meet the current principal and future school leadership profiles.</p>
              <span><ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="principal section">
        <div className="container principal-grid">
          <div className="principal-copy">
            <p className="eyebrow">School Leadership</p>
            <div className="section-heading">
              <h2>Leading the school community</h2>
              <div className="gold-line" />
              <p>
                The current principal of Vryheid Comprehensive Secondary School
                is <strong>F.D. Maseko</strong>.
              </p>            </div>
            <Link href="/leadership" className="button button-gold">
              View Leadership <ArrowRight size={16} />
            </Link>
          </div>

          <div className="picture-placeholder principal-picture">
            PICTURE GOES HERE
          </div>
        </div>
      </section>

      <section className="heritage-banner">
        <div className="container heritage-content">
          <p className="eyebrow">Our Heritage</p>
          <h2>Learn where our story began.</h2>
          <p>
            Discover the publicly documented history of the institution and its
            evolution into Vryheid Comprehensive Secondary School.
          </p>
          <Link href="/history" className="button button-outline">
            Read Our History <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          overflow: hidden;
          min-height: 720px;
          display: flex;
          align-items: center;
          background:
            radial-gradient(circle at 72% 42%, rgba(217, 182, 61, 0.17), transparent 23%),
            radial-gradient(circle at 82% 70%, rgba(165, 22, 27, 0.15), transparent 28%),
            linear-gradient(135deg, #060606 0%, #111111 55%, #050505 100%);
          color: white;
        }

        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: linear-gradient(to bottom, black, transparent);
        }

        .hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
          padding: 100px 0;
        }

        .hero h1 {
          max-width: 760px;
          margin: 0;
          font-family: var(--font-cinzel), Georgia, serif;
          font-size: clamp(3.2rem, 7vw, 6.6rem);
          line-height: 0.98;
          letter-spacing: -0.04em;
        }

        .hero h1 span {
          color: var(--gold-light);
        }

        .hero-text {
          max-width: 650px;
          margin: 28px 0 0;
          color: #d5d5d5;
          font-size: 1.08rem;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }

        .hero-visual {
          display: grid;
          place-items: center;
          min-height: 500px;
        }

        .crest-orbit {
          width: min(410px, 90%);
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          border: 1px solid rgba(217, 182, 61, 0.22);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(217,182,61,0.13), rgba(0,0,0,0) 68%);
          box-shadow: 0 0 0 28px rgba(217, 182, 61, 0.025);
        }

        .crest-orbit img {
          width: min(260px, 65%);
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 22px 34px rgba(0,0,0,0.45));
        }

        .identity-grid,
        .principal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 76px;
          align-items: center;
        }

        .identity {
          background: #f8f5ed;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 30px;
          color: var(--red);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .explore {
          background: #0d0d0d;
          color: white;
        }

        .explore :global(.section-heading) h2 {
          color: white;
        }

        .explore-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 44px;
        }

        .feature-card {
          position: relative;
          min-height: 250px;
          padding: 30px;
          border: 1px solid rgba(255,255,255,0.09);
          background: linear-gradient(145deg, #171717, #0c0c0c);
          transition: transform 180ms ease, border-color 180ms ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          border-color: rgba(217,182,61,0.48);
        }

        .feature-card :global(svg) {
          color: var(--gold);
        }

        .feature-card h3 {
          margin: 28px 0 10px;
          font-family: var(--font-cinzel), Georgia, serif;
          color: var(--gold-light);
        }

        .feature-card p {
          margin: 0;
          color: #bdbdbd;
          font-size: 0.9rem;
          line-height: 1.7;
        }

        .feature-card span {
          position: absolute;
          right: 24px;
          bottom: 24px;
          color: var(--gold);
        }

        .principal {
          background: #f2ede2;
        }

        .principal-picture {
          min-height: 440px;
        }

        .heritage-banner {
          padding: 110px 0;
          background:
            linear-gradient(90deg, rgba(0,0,0,0.84), rgba(0,0,0,0.68)),
            radial-gradient(circle at 80% 30%, rgba(165,22,27,0.4), transparent 28%),
            #101010;
          color: white;
        }

        .heritage-content {
          max-width: 900px;
        }

        .heritage-content h2 {
          margin: 0;
          font-family: var(--font-cinzel), Georgia, serif;
          font-size: clamp(2.4rem, 5vw, 4.8rem);
          line-height: 1.05;
        }

        .heritage-content > p:not(.eyebrow) {
          max-width: 700px;
          margin: 20px 0 30px;
          color: #d0d0d0;
          line-height: 1.8;
        }

        @media (max-width: 980px) {
          .hero-grid,
          .identity-grid,
          .principal-grid {
            grid-template-columns: 1fr;
          }

          .hero {
            min-height: auto;
          }

          .hero-visual {
            min-height: 360px;
          }

          .hero-copy {
            padding-top: 30px;
          }

          .explore-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .hero-grid {
            padding: 68px 0 78px;
            gap: 34px;
          }

          .hero h1 {
            font-size: clamp(3rem, 15vw, 5rem);
          }

          .hero-actions {
            display: grid;
          }

          .hero-actions :global(.button) {
            justify-content: center;
          }

          .explore-grid {
            grid-template-columns: 1fr;
          }

          .identity-grid,
          .principal-grid {
            gap: 46px;
          }
        }
      `}</style>
    </>
  );
}
