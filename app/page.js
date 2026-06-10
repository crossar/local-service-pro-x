import { site } from "../data/site";

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <div>
          <strong>{site.businessName}</strong>
          <span>{site.templateName}</span>
        </div>

        <a href="#quote" className="navBtn">
          Get Quote
        </a>
      </nav>

      <section className="hero">
        <div className="heroContent">
          <p className="tag">Demo Website Template</p>
          <h1>{site.heroTitle}</h1>
          <p>{site.heroText}</p>

          <div className="heroButtons">
            <a href="#quote" className="primaryBtn">
              Get Free Quote
            </a>
            <a href="#services" className="secondaryBtn">
              View Services
            </a>
          </div>

          <p className="note">
            Placeholder content only. Replace business names, phone numbers,
            reviews, and locations.
          </p>
        </div>

        <div className="commandCard">
          <p>Business Command Center</p>
          <h3>{site.industry}</h3>

          <div className="miniStats">
            <span>Mobile Ready</span>
            <span>SEO Friendly</span>
            <span>Lead Focused</span>
          </div>
        </div>
      </section>

      <section className="process">
        {site.process.map((step, index) => (
          <div className="processStep" key={step}>
            <span>0{index + 1}</span>
            <h3>{step}</h3>
          </div>
        ))}
      </section>

      <section className="section" id="services">
        <p className="tag">Services</p>
        <h2>Show what your business does best</h2>

        <div className="serviceGrid">
          {site.services.map((service) => (
            <div className="serviceCard" key={service.title}>
              <div className="icon">✦</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span>Learn More →</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stats">
        {site.stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.number}</strong>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="split">
        <div>
          <p className="tag">Why It Works</p>
          <h2>A website layout built to convert visitors into leads</h2>
          <p>
            Use this section to show why the business is trustworthy,
            professional, and easy to contact.
          </p>
        </div>

        <div className="featureBox">
          {site.features.map((feature) => (
            <p key={feature}>✓ {feature}</p>
          ))}
        </div>
      </section>

      <section className="showcase">
        <p className="tag">Before & After</p>
        <h2>Show real results with visual proof</h2>

        <div className="showcaseGrid">
          <div>
            <span>Before</span>
          </div>
          <div>
            <span>After</span>
          </div>
        </div>
      </section>

      <section className="section soft">
        <p className="tag">Reviews</p>
        <h2>Add real customer testimonials</h2>

        <div className="serviceGrid two">
          {site.testimonials.map((review, index) => (
            <div className="reviewCard" key={index}>
              <div className="stars">★★★★★</div>
              <p>“{review.text}”</p>
              <strong>- {review.name}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="quote" id="quote">
        <div>
          <p className="tag">Contact</p>
          <h2>Request a free quote</h2>
          <p>
            Replace this form with a real form service, booking link, or email
            setup.
          </p>

          <div className="areas">
            {site.areas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <form>
          <input placeholder="Your name" />
          <input placeholder="Phone number" />
          <input placeholder="Email address" />
          <textarea placeholder="Tell us what service you need" />
          <button type="button">Submit Request</button>
        </form>
      </section>

      <footer>
        <strong>{site.businessName}</strong>
        <p>
          {site.phone} · {site.email} · {site.serviceArea}
        </p>
        <small>Demo template. Replace all placeholder content.</small>
      </footer>
    </main>
  );
}
