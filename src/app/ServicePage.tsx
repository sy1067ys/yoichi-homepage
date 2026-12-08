import type { ReactNode } from "react";
import "./service-pages.css";

type Entry = readonly [title: string, description: string];

type ServicePageProps = {
  name: string;
  title: ReactNode;
  audience: string;
  introduction: string;
  photo: { src: string; alt: string; width: number; height: number };
  actions: ReactNode;
  children: ReactNode;
};

export default function ServicePage({ name, title, audience, introduction, photo, actions, children }: ServicePageProps) {
  return (
    <div className="service-page">
      <section className="service-hero" aria-labelledby="service-title">
        <div className="hm-wrap">
          <nav className="service-breadcrumb" aria-label="現在の位置">
            <a href="/">ホーム</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <div className="service-hero-grid">
            <div>
              <p className="service-kicker">{audience}</p>
              <h1 id="service-title">{title}</h1>
              <p className="service-lead">{introduction}</p>
              <div className="service-actions">{actions}</div>
            </div>
            <figure className="service-photo">
              <img {...photo} />
            </figure>
          </div>
        </div>
      </section>
      {children}
    </div>
  );
}

export function ServiceCards({ heading, items }: { heading: string; items: readonly Entry[] }) {
  return (
    <section className="service-section hm-wrap" aria-labelledby="service-offerings">
      <h2 id="service-offerings" className="hm-h2 service-heading">{heading}</h2>
      <ul className="service-cards" role="list">
        {items.map(([title, description]) => (
          <li key={title} className="service-card">
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceSteps({ heading, steps }: { heading: string; steps: readonly Entry[] }) {
  return (
    <section className="service-section hm-wrap" aria-labelledby="service-flow">
      <h2 id="service-flow" className="hm-h2 service-heading">{heading}</h2>
      <ol className="service-steps" role="list">
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span className="service-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ServiceQuestions({ items }: { items: readonly Entry[] }) {
  return (
    <section className="service-section hm-wrap" aria-labelledby="service-questions">
      <h2 id="service-questions" className="hm-h2 service-heading">よくある質問</h2>
      <div className="service-questions">
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
