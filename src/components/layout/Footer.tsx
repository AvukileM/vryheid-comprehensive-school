"use client";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image
            src="/images/branding/vcss-crest.png"
            alt="Vryheid Comprehensive Secondary School crest"
            width={84}
            height={102}
          />
          <div>
            <p className="footer-school">Vryheid Comprehensive<br />Secondary School</p>
            <p className="footer-motto">Education • Enlightens</p>
          </div>
        </div>

        <div>
          <p className="footer-heading">Explore</p>
          <div className="footer-links">
            <Link href="/about">About Us</Link>
            <Link href="/history">Our History</Link>
            <Link href="/leadership">Leadership</Link>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vryheid Comprehensive Secondary School</span>
        <span>Website development in progress</span>
      </div>

      <style jsx>{`
        .footer {
          background: #070707;
          color: white;
          padding-top: 64px;
          border-top: 3px solid var(--gold);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.7fr;
          gap: 56px;
          padding-bottom: 56px;
        }

        .footer-brand {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .footer-brand :global(img) {
          width: auto;
          height: 92px;
          object-fit: contain;
        }

        .footer-school {
          margin: 8px 0 10px;
          font-family: var(--font-cinzel), Georgia, serif;
          color: var(--gold-light);
          font-size: 1rem;
          line-height: 1.45;
        }

        .footer-motto {
          margin: 0;
          color: #bcbcbc;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .footer-heading {
          margin: 8px 0 16px;
          color: var(--gold);
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .footer-links {
          display: grid;
          gap: 12px;
        }

        .footer-links a,
        .footer-note {
          color: #c9c9c9;
          font-size: 0.9rem;
          line-height: 1.7;
        }

        .footer-links a:hover {
          color: var(--gold-light);
        }

        .footer-bottom {
          padding: 22px 0 28px;
          border-top: 1px solid rgba(255,255,255,0.1);
          display: flex;
          justify-content: space-between;
          gap: 20px;
          color: #8e8e8e;
          font-size: 0.72rem;
        }

        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 34px;
          }

          .footer-bottom {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
