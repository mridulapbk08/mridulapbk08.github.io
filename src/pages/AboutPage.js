import React from "react";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <section className="about-page-section">
        <h1>About Me</h1>

        <p>
          I’m Mridula Prabhakar, a software engineer and independent
          researcher based in Boston. I work as a Software Development
          Engineer at Mindlance, building full-stack features and backend
          services for enterprise SaaS products. I earned my M.S. in Software Engineering Systems from Northeastern University in December 2025 and a
          B.Tech. in Computer Science and Engineering from Guru Gobind Singh
          Indraprastha University (2021).
        </p>

        <p>
          My research looks at how software systems can make dependable
          decisions under uncertainty. I have written three preprints:
          TRUST-Campus, on deciding whether a retrieval-augmented
          question-answering system has enough evidence to answer or should
          abstain; VERA-SE, on verifying AI-generated software patches before
          accepting them; and a self-healing workflow orchestration framework
          that compares automated recovery policies under injected faults. I
          am looking for PhD opportunities to continue this work.
        </p>

        <p>
          Before graduate school, I spent two years at Accenture as an
          Application Development Analyst, building Java and Spring Boot
          microservices for enterprise systems. At Northeastern, I was a
          Graduate Lead Teaching Assistant for Object-Oriented Design in Java,
          a Teaching Assistant for Design Patterns in Java, and a TA Peer
          Mentor for more than 200 teaching assistants, and I received the
          Teaching Assistant Excellence Award in 2026.
        </p>

        <h2>Research Interests</h2>

        <ul className="about-list">
          <li>AI for software engineering, automated program repair, and software verification</li>
          <li>Evidence- and uncertainty-aware decision-making in AI systems</li>
          <li>Dependable distributed systems and automated recovery</li>
        </ul>

        <h2>Engineering Experience</h2>

        <ul className="about-list">
          <li>Backend services and REST APIs in Go, Java with Spring Boot, and Python</li>
          <li>Full-stack features with React, Next.js, and TypeScript</li>
          <li>PostgreSQL and MySQL databases, CI/CD pipelines, and infrastructure as code with Terraform</li>
        </ul>

        <h2>Outside of Work</h2>

        <p>
          At university, I captained the women’s intercollegiate badminton
          team, organized technical events as Event Head of the IEEE Student
          Branch, and served as International Services Director of the
          Rotaract Club (Rotary International District 3011). In Boston, I
          have shared co-op experiences and career guidance on student-led
          panels, volunteered with CodeSquad, and taken part in women-in-STEM
          communities such as WEST, Husky Systers Code, and NUWIT.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;