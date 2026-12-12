
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Login failed.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <div className="login-layout">

        {/* LEFT BRAND SECTION */}

        <section className="brand-section">

          <div className="brand-logo">
            <div className="logo-mark">F</div>
            <div>
              <h2>FIZZORA</h2>
              <span>BEVERAGE STUDIO</span>
            </div>
          </div>

          <div className="brand-content">
            <span className="brand-eyebrow">
              <span className="eyebrow-line"></span>
              THE ART OF REFRESHMENT
            </span>

            <h1>
              Good vibes.
              <br />
              <span>Great taste.</span>
              <br />
              Better business.
            </h1>

            <p>
              Your brand, your orders, your journey.
              Everything you need to keep the FIZZORA
              experience flowing.
            </p>

            <div className="brand-divider"></div>

            <div className="brand-footer">
              <div className="brand-footer-icon">✦</div>
              <div>
                <strong>POP YOUR MOOD.</strong>
                <span>SIP THE VIBE.</span>
              </div>
            </div>
          </div>

          {/* Decorative soda-inspired artwork */}

          <div className="artwork">
            <div className="art-glow"></div>

            <div className="art-ring ring-one"></div>
            <div className="art-ring ring-two"></div>

            <div className="can-shadow"></div>

            <div className="soda-can">
              <div className="can-top"></div>
              <div className="can-shine"></div>

              <div className="can-brand">
                <span>F</span>
                <strong>FIZZORA</strong>
                <small>ORIGINAL SODA</small>
              </div>

              <div className="can-bottom-text">
                POP YOUR MOOD
              </div>
            </div>

            <div className="floating-bubble bubble-a"></div>
            <div className="floating-bubble bubble-b"></div>
            <div className="floating-bubble bubble-c"></div>
            <div className="floating-bubble bubble-d"></div>
          </div>

          <div className="copyright">
            © 2026 FIZZORA. ALL RIGHTS RESERVED.
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}

        <section className="form-section">

          <div className="mobile-brand">
            <div className="logo-mark">F</div>
            <h2>FIZZORA</h2>
          </div>

          <div className="login-card">

            <div className="card-top">
              <div className="admin-icon">✧</div>
              <span className="secure-label">
                <span></span> SECURE ADMIN ACCESS
              </span>
            </div>

            <div className="form-heading">
              <span>WELCOME BACK</span>
              <h2>Sign in<span>.</span></h2>
              <p>
                Access your workspace and manage your
                FIZZORA business.
              </p>
            </div>

            <form onSubmit={handleLogin}>

              <div className="field-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your admin email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="password">PASSWORD</label>

                <div className="input-wrapper">
                  <span className="input-icon">⌑</span>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="error-message" role="alert">
                  <span>!</span>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="button-loader"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    Access Dashboard
                    <span>↗</span>
                  </>
                )}
              </button>

            </form>

            <div className="card-divider">
              <span></span>
              <small>FIZZORA WORKSPACE</small>
              <span></span>
            </div>

            <div className="security-note">
              <span>◈</span>
              Your admin session is protected.
            </div>

          </div>

          <div className="bottom-note">
            <span>CRAFTED FOR GOOD VIBES</span>
            <span>FIZZORA® / 01</span>
          </div>

        </section>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          background: #191a18;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px;
        }

        .ambient {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
        }

        .ambient-one {
          width: 420px;
          height: 420px;
          background: #d9663530;
          top: -190px;
          left: -150px;
        }

        .ambient-two {
          width: 450px;
          height: 450px;
          background: #e99b3c20;
          bottom: -220px;
          right: -140px;
        }

        .login-layout {
          width: 100%;
          max-width: 1200px;
          min-height: 680px;
          display: grid;
          grid-template-columns: 1fr 0.88fr;
          background: #22231f;
          border: 1px solid #ffffff12;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 30px 100px #00000055;
          position: relative;
          z-index: 1;
        }

        /* BRAND SECTION */

        .brand-section {
          position: relative;
          padding: 43px 48px;
          background:
            radial-gradient(ellipse at 75% 75%, #c66c3430, transparent 40%),
            linear-gradient(145deg, #282a25, #1e201c);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 13px;
          z-index: 2;
        }

        .logo-mark {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #ffc080, #e96d3d);
          color: #25241e;
          border-radius: 13px;
          display: grid;
          place-items: center;
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          font-weight: 800;
        }

        .brand-logo h2,
        .mobile-brand h2 {
          font-size: 20px;
          letter-spacing: 3px;
          margin: 0;
          font-weight: 800;
        }

        .brand-logo span {
          display: block;
          font-size: 8px;
          color: #a3a298;
          letter-spacing: 2px;
          margin-top: 4px;
        }

        .brand-content {
          position: relative;
          z-index: 2;
          margin-top: 88px;
          max-width: 410px;
        }

        .brand-eyebrow {
          color: #e7a36d;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .eyebrow-line {
          width: 23px;
          height: 1px;
          background: #e7a36d;
        }

        .brand-content h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 4vw, 52px);
          line-height: 1.15;
          margin: 20px 0;
          letter-spacing: -1px;
        }

        .brand-content h1 span {
          color: #ffae72;
          font-style: italic;
        }

        .brand-content p {
          max-width: 330px;
          color: #aaa99e;
          font-size: 12px;
          line-height: 1.9;
        }

        .brand-divider {
          height: 1px;
          background: #ffffff17;
          width: 75%;
          margin: 30px 0 20px;
        }

        .brand-footer {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .brand-footer-icon {
          color: #ffb16f;
          font-size: 28px;
        }

        .brand-footer strong,
        .brand-footer span {
          display: block;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .brand-footer span {
          color: #929188;
          margin-top: 4px;
        }

        /* DECORATIVE CAN */

        .artwork {
          position: absolute;
          right: 35px;
          bottom: 55px;
          width: 210px;
          height: 270px;
          display: grid;
          place-items: center;
          opacity: .95;
        }

        .art-glow {
          position: absolute;
          width: 200px;
          height: 200px;
          background: #ec843c35;
          filter: blur(55px);
          border-radius: 50%;
        }

        .art-ring {
          position: absolute;
          border: 1px solid #ffffff20;
          border-radius: 50%;
        }

        .ring-one {
          width: 190px;
          height: 190px;
        }

        .ring-two {
          width: 235px;
          height: 235px;
        }

        .soda-can {
          width: 105px;
          height: 205px;
          background: linear-gradient(90deg, #a83f21, #f28a4c 30%, #e95c31 75%, #9d351f);
          border-radius: 15px 15px 20px 20px;
          position: relative;
          transform: rotate(-9deg);
          box-shadow: 14px 18px 35px #00000055;
          animation: can-float 5s ease-in-out infinite;
          z-index: 2;
          overflow: hidden;
        }

        .can-top {
          height: 10px;
          background: linear-gradient(#aaa, #555);
          border-radius: 50%;
          width: 92%;
          margin: auto;
        }

        .can-shine {
          position: absolute;
          top: 0;
          left: 17px;
          width: 12px;
          height: 100%;
          background: #ffffff20;
          filter: blur(4px);
        }

        .can-brand {
          position: absolute;
          top: 48px;
          left: 0;
          right: 0;
          text-align: center;
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .can-brand span {
          font-family: 'Playfair Display', serif;
          font-size: 58px;
          line-height: 1;
          font-weight: 800;
        }

        .can-brand strong {
          font-size: 9px;
          letter-spacing: 2px;
        }

        .can-brand small {
          font-size: 6px;
          letter-spacing: 2px;
          margin-top: 5px;
        }

        .can-bottom-text {
          position: absolute;
          bottom: 17px;
          text-align: center;
          width: 100%;
          font-size: 6px;
          letter-spacing: 2px;
          color: white;
        }

        .can-shadow {
          position: absolute;
          bottom: 19px;
          width: 115px;
          height: 15px;
          border-radius: 50%;
          background: #00000060;
          filter: blur(9px);
        }

        @keyframes can-float {
          0%, 100% { transform: rotate(-9deg) translateY(0); }
          50% { transform: rotate(-5deg) translateY(-12px); }
        }

        .floating-bubble {
          position: absolute;
          border: 1px solid #ffffff50;
          background: #ffffff0b;
          border-radius: 50%;
          animation: bubble-float 4s ease-in-out infinite;
        }

        .bubble-a {
          width: 16px;
          height: 16px;
          top: 20px;
          left: 30px;
        }

        .bubble-b {
          width: 29px;
          height: 29px;
          right: 10px;
          top: 65px;
          animation-delay: 1s;
        }

        .bubble-c {
          width: 12px;
          height: 12px;
          left: 15px;
          bottom: 40px;
          animation-delay: 2s;
        }

        .bubble-d {
          width: 21px;
          height: 21px;
          right: 30px;
          bottom: 25px;
          animation-delay: .5s;
        }

        @keyframes bubble-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-13px); }
        }

        .copyright {
          position: absolute;
          bottom: 25px;
          left: 48px;
          color: #77776e;
          font-size: 8px;
          letter-spacing: 1.5px;
        }

        /* LOGIN FORM */

        .form-section {
          background: #f7f5f0;
          color: #252520;
          padding: 55px 45px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          max-width: 390px;
          background: #fff;
          padding: 37px;
          border: 1px solid #eeece6;
          border-radius: 20px;
          box-shadow: 0 15px 50px #24241c0c;
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 35px;
        }

        .admin-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #fff0e4;
          color: #dd7940;
          display: grid;
          place-items: center;
          font-size: 23px;
        }

        .secure-label {
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #929189;
        }

        .secure-label span {
          display: inline-block;
          width: 6px;
          height: 6px;
          background: #48a56b;
          border-radius: 50%;
          margin-right: 5px;
        }

        .form-heading > span {
          font-size: 9px;
          letter-spacing: 2px;
          color: #d77b46;
          font-weight: 800;
        }

        .form-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: 43px;
          margin: 9px 0 7px;
          letter-spacing: -1px;
        }

        .form-heading h2 span {
          color: #e97c44;
        }

        .form-heading p {
          color: #96948b;
          font-size: 11px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .field-group {
          margin-bottom: 22px;
        }

        .field-group label {
          display: block;
          color: #69685f;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
          margin-bottom: 9px;
        }

        .input-wrapper {
          height: 51px;
          border: 1px solid #e9e7e0;
          border-radius: 10px;
          display: flex;
          align-items: center;
          padding: 0 14px;
          background: #fdfcf9;
          transition: .25s;
        }

        .input-wrapper:focus-within {
          border-color: #e68a52;
          box-shadow: 0 0 0 3px #e68a5215;
          background: white;
        }

        .input-icon {
          color: #b0aea5;
          font-size: 16px;
          margin-right: 11px;
        }

        .input-wrapper input {
          width: 100%;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #292923;
          font-family: inherit;
          font-size: 11px;
        }

        .input-wrapper input::placeholder {
          color: #b7b5ad;
        }

        .password-toggle {
          background: transparent;
          border: none;
          color: #d77b46;
          font-size: 8px;
          letter-spacing: 1px;
          font-weight: 800;
          cursor: pointer;
          padding: 8px 0 8px 8px;
        }

        .login-button {
          width: 100%;
          height: 52px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(100deg, #282923, #3d3b30);
          color: white;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .5px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 28px;
          transition: .3s;
        }

        .login-button span {
          font-size: 18px;
        }

        .login-button:hover:not(:disabled) {
          background: linear-gradient(100deg, #df713d, #f39a58);
          transform: translateY(-2px);
          box-shadow: 0 9px 20px #e17c4230;
        }

        .login-button:disabled {
          opacity: .7;
          cursor: wait;
        }

        .button-loader {
          width: 15px;
          height: 15px;
          border: 2px solid #ffffff50;
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .error-message {
          background: #fff0ee;
          color: #c74c43;
          padding: 11px 12px;
          border-radius: 8px;
          font-size: 10px;
          display: flex;
          gap: 9px;
          align-items: center;
          line-height: 1.5;
        }

        .error-message span {
          font-weight: 900;
          font-size: 14px;
        }

        .card-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 30px 0 18px;
        }

        .card-divider span {
          flex: 1;
          height: 1px;
          background: #efeee9;
        }

        .card-divider small {
          color: #aaa89e;
          font-size: 7px;
          letter-spacing: 1.4px;
          font-weight: 800;
        }

        .security-note {
          text-align: center;
          color: #9b9990;
          font-size: 9px;
        }

        .security-note span {
          color: #e18a50;
          margin-right: 5px;
          font-size: 13px;
        }

        .bottom-note {
          width: 100%;
          max-width: 390px;
          display: flex;
          justify-content: space-between;
          margin-top: 25px;
          color: #aaa79c;
          font-size: 8px;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .mobile-brand {
          display: none;
        }

        @media (max-width: 900px) {
          .login-page {
            padding: 20px;
          }

          .login-layout {
            grid-template-columns: .9fr 1fr;
          }

          .brand-section {
            padding: 35px 30px;
          }

          .brand-content h1 {
            font-size: 38px;
          }

          .artwork {
            right: 5px;
            transform: scale(.8);
          }

          .copyright {
            left: 30px;
          }

          .form-section {
            padding: 35px 25px;
          }

          .login-card {
            padding: 28px;
          }
        }

        @media (max-width: 650px) {
          .login-page {
            padding: 0;
            background: #f7f5f0;
            min-height: 100vh;
          }

          .login-layout {
            display: block;
            min-height: 100vh;
            border-radius: 0;
            border: none;
            background: #f7f5f0;
          }

          .brand-section {
            display: none;
          }

          .form-section {
            min-height: 100vh;
            padding: 35px 20px;
            justify-content: center;
          }

          .mobile-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 32px;
            color: #252520;
          }

          .mobile-brand h2 {
            font-size: 18px;
          }

          .login-card {
            padding: 28px 23px;
            max-width: 420px;
          }

          .form-heading h2 {
            font-size: 39px;
          }

          .bottom-note {
            max-width: 420px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
