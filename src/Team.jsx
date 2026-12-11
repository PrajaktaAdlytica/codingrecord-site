import React from "react";
import "./team.css";

const people = [
  {
    "name": "Deirdre Kinsella",
    "role": "Coding Workflow Research",
    "bio": "Deirdre studies what reviewers need when documentation calls for a closer look.",
    "image": "/team-portraits/deirdre-kinsella.jpg"
  },
  {
    "name": "Tunde Adeyemi",
    "role": "Product Engineering",
    "bio": "Tunde builds the evidence trail between a claim review and the passages a reviewer can inspect.",
    "image": "/team-portraits/tunde-adeyemi.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-codingrecord" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Dublin, Ireland</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CodingRecord team</Heading>
          <p>We focus on how coding reviewers connect each open question to the part of the record that supports it.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
