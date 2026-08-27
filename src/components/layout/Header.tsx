"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/history", label: "Our History" },
  { href: "/leadership", label: "Leadership" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <div className="brand-mark">
            <Image
              src="/images/branding/vcss-crest.png"
              alt="Vryheid Comprehensive Secondary School crest"
              width={46}
              height={56}
              priority
            />
          </div>
          <div className="brand-copy">
            <strong>Vryheid Comprehensive</strong>
            <span>Secondary School</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <div className="container">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}

      <style jsx>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(7, 7, 7, 0.97);
          border-bottom: 1px solid rgba(217, 182, 61, 0.18);
          backdrop-filter: blur(14px);
        }

        .header-inner {
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          color: white;
        }

        .brand-mark {
          width: 42px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .brand-mark :global(img) {
          width: auto;
          height: 52px;
          object-fit: contain;
        }

        .brand-copy {
          display: grid;
          line-height: 1.05;
        }

        .brand-copy strong {
          font-family: var(--font-cinzel), Georgia, serif;
          color: var(--gold-light);
          font-size: 0.9rem;
          white-space: nowrap;
        }

        .brand-copy span {
          margin-top: 5px;
          color: #d7d7d7;
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 28px;
          color: #d9d9d9;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }

        .desktop-nav a {
          transition: color 180ms ease;
        }

        .desktop-nav a:hover {
          color: var(--gold-light);
        }

        .menu-button {
          display: none;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(217, 182, 61, 0.35);
          background: transparent;
          color: white;
          cursor: pointer;
        }

        .mobile-nav {
          border-top: 1px solid rgba(217, 182, 61, 0.16);
          background: #0b0b0b;
        }

        .mobile-nav > div {
          padding: 16px 0 22px;
          display: grid;
        }

        .mobile-nav a {
          padding: 14px 0;
          color: white;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          font-size: 0.84rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }

          .menu-button {
            display: grid;
            place-items: center;
          }
        }

        @media (max-width: 480px) {
          .brand-copy strong {
            font-size: 0.72rem;
          }

          .brand-copy span {
            font-size: 0.5rem;
          }
        }
      `}</style>
    </header>
  );
}
