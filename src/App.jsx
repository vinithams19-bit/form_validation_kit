import React, { useState } from "react";
import ValidationField from "./components/ValidationField.jsx";
import { validate } from "./lib/validation.js";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
};

const examples = [
  { number: "01", label: "Required fields", description: "Catch empty inputs before they get submitted.", icon: "✳" },
  { number: "02", label: "Email addresses", description: "Check for a familiar name@domain format.", icon: "@" },
  { number: "03", label: "Phone numbers", description: "Allow common formatting, then check the digits.", icon: "↗" },
  { number: "04", label: "Strong passwords", description: "Make sure a password has at least 8 characters.", icon: "⌑" },
];

function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const errors = Object.fromEntries(
    Object.entries(values).map(([field, value]) => [field, validate(field, value)]),
  );
  const hasErrors = Object.values(errors).some(Boolean);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  function touchField(event) {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(Object.fromEntries(Object.keys(initialValues).map((field) => [field, true])));
    setSubmitted(!hasErrors);
    if (hasErrors) {
      const firstInvalidField = Object.keys(errors).find((field) => errors[field]);
      requestAnimationFrame(() => document.getElementById(`demo-${firstInvalidField}`)?.focus());
      return;
    }
    setValues(initialValues);
    setTouched({});
    setShowPassword(false);
  }

  function handleReset() {
    setValues(initialValues);
    setTouched({});
    setSubmitted(false);
    setShowPassword(false);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Form Validation Kit home">
          <span className="brand-icon" aria-hidden="true">F</span>
          <span>Form Validation <span className="brand-muted">Kit</span></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#playground">Try the demo</a>
          <a className="nav-cta" href="#get-started">Get started <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A FRIENDLIER WAY TO BUILD FORMS</p>
            <h1 id="hero-title">Good forms.<br /><span>Fewer errors.</span></h1>
            <p className="hero-description">
              A simple, reusable validation kit to help you catch mistakes early and make every form feel a little easier.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#playground">Try the interactive demo <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#how-it-works">Explore the examples <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="privacy-mark" aria-hidden="true">✓</span> No account needed. Nothing you enter is saved.</div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-glow" />
            <div className="demo-window">
              <div className="window-bar"><span /><span /><span /><b>signup-form.jsx</b></div>
              <div className="window-content">
                <span className="code-muted">// Validate as you type</span>
                <div className="code-line"><span className="code-purple">const</span> email = <span className="code-green">"hello@example.com"</span>;</div>
                <div className="code-line"><span className="code-purple">const</span> isValid = <span className="code-blue">validateEmail</span>(email);</div>
                <div className="code-result"><span>✓</span> Looks good to go!</div>
              </div>
            </div>
            <div className="art-spark art-spark-one">✳</div>
            <div className="art-spark art-spark-two">✦</div>
            <div className="art-caption"><span className="caption-dot" /> Friendly feedback, right when it matters.</div>
          </div>
        </section>

        <section className="examples-section" id="how-it-works" aria-labelledby="examples-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE ESSENTIALS</p>
              <h2 id="examples-title">Everything a good form needs.</h2>
            </div>
            <p>Four everyday checks. Clear feedback. No extra fuss.</p>
          </div>
          <div className="example-grid">
            {examples.map((example) => (
              <article className="example-card" key={example.number}>
                <div className="example-card-top"><span className="example-icon" aria-hidden="true">{example.icon}</span><span className="example-number">{example.number}</span></div>
                <h3>{example.label}</h3>
                <p>{example.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="playground-section" id="playground" aria-labelledby="playground-title">
          <div className="playground-intro">
            <p className="eyebrow">YOUR TURN</p>
            <h2 id="playground-title">See it in action.</h2>
            <p>Try a few values to see helpful validation in real time. These fields are just a demo—not a sign-up form.</p>
            <div className="local-note"><span aria-hidden="true">⌑</span><span><strong>Private by design</strong><br />Nothing is sent to a server or saved.</span></div>
          </div>

          <form className="demo-form" onSubmit={handleSubmit} onReset={handleReset} noValidate aria-describedby="demo-privacy">
            <div className="demo-form-heading">
              <div><span className="demo-kicker">INTERACTIVE EXAMPLE</span><h3>Test the validators</h3></div>
              <span className="local-badge"><span /> LOCAL ONLY</span>
            </div>
            <div className="demo-fields">
              <ValidationField
                id="demo-name"
                name="name"
                label="Name"
                hint="Required field example"
                value={values.name}
                error={touched.name ? errors.name : ""}
                success={touched.name && !errors.name}
                autoComplete="off"
                onChange={updateField}
                onBlur={touchField}
              />
              <ValidationField
                id="demo-email"
                name="email"
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={values.email}
                error={touched.email ? errors.email : ""}
                success={touched.email && !errors.email}
                autoComplete="off"
                onChange={updateField}
                onBlur={touchField}
              />
              <ValidationField
                id="demo-phone"
                name="phone"
                label="Phone number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                hint="Enter 10 to 15 digits"
                value={values.phone}
                error={touched.phone ? errors.phone : ""}
                success={touched.phone && !errors.phone}
                autoComplete="off"
                onChange={updateField}
                onBlur={touchField}
              />
              <ValidationField
                id="demo-password"
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={values.password}
                error={touched.password ? errors.password : ""}
                success={touched.password && !errors.password}
                autoComplete="new-password"
                onChange={updateField}
                onBlur={touchField}
                trailingAction={
                  <button
                    className="password-toggle"
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((shown) => !shown)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                }
              />
            </div>
            <div className="demo-actions">
              <button className="button button-primary" type="submit">Check my form <span aria-hidden="true">→</span></button>
              <button className="button button-quiet" type="reset">Clear fields</button>
            </div>
            <p className="form-privacy" id="demo-privacy"><span aria-hidden="true">⌑</span> Demo only. Values clear automatically when all checks pass.</p>
            <div className="submit-feedback" aria-live="polite" aria-atomic="true">
              {submitted && <p className="feedback-success"><span aria-hidden="true">✓</span> All checks passed. Your demo values have been cleared and nothing was submitted.</p>}
              {!submitted && Object.values(touched).some(Boolean) && hasErrors && Object.values(touched).every(Boolean) && (
                <p className="feedback-error">A few fields need attention. Check the messages above.</p>
              )}
            </div>
          </form>
        </section>

        <section className="get-started" id="get-started" aria-labelledby="get-started-title">
          <div><p className="eyebrow">BUILT FOR YOUR NEXT PROJECT</p><h2 id="get-started-title">Simple to try. Easy to adapt.</h2></div>
          <p>Use the reusable field component and validators as a starting point for your own forms.</p>
          <a className="button button-dark" href="#how-it-works">Explore the examples <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-icon" aria-hidden="true">F</span><span>Form Validation <span className="brand-muted">Kit</span></span></a>
        <p>Thoughtful validation, without the fuss.</p>
        <span className="footer-privacy">No personal data is stored.</span>
      </footer>
    </div>
  );
}

export default App;
