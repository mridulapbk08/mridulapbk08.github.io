import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

import portrait from "../assets/images/Mridula_Prabhakar.jpg";
import skyline from "../assets/images/boston-twilight.webp";
import "./ContactPage.css";

const email = "prabhakar.m@northeastern.edu";

function Icon({ name }) {
  const strokes = {
    pin: <><path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/></>,
    copy: <><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15.5 5.2a2.2 2.2 0 0 0-2.2-2.2H5.2A2.2 2.2 0 0 0 3 5.2v8.1a2.2 2.2 0 0 0 2.2 2.2"/></>,
    check: <path d="m4 12 5 5L20 6"/>,
    cv: <><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M13 2v6h6M8 12h7m-7 4h5"/></>
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {strokes[name]}
    </svg>
  );
}

function ContactArt() {
  return (
    <div className="reach-art" aria-hidden="true">
      <img src={skyline} alt="" width="1536" height="1024" />
      <svg className="reach-flight" viewBox="0 0 600 200" fill="none">
        <defs>
          <linearGradient id="reach-trail" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#c2bbff" stopOpacity="0"/>
            <stop offset=".38" stopColor="#cad0ff" stopOpacity=".7"/>
            <stop offset="1" stopColor="#ffffff" stopOpacity=".95"/>
          </linearGradient>
        </defs>
        <path d="M6 186C132 189 309 102 257 57C206 13 170 137 300 132C383 129 430 72 486 60"
          stroke="url(#reach-trail)" strokeWidth="2" strokeDasharray="6 9" strokeLinecap="round"/>
        <g transform="translate(493 4) rotate(-6 47 35)">
          <path d="M0 32 97 0 38 50Z" fill="#f6f8ff"/>
          <path d="m30 43 1 29L97 0Z" fill="#aaa9ef"/>
          <path d="m31 72 13-23 18 8Z" fill="#777ed4"/>
          <path d="M39 49 97 0 71 68Z" fill="#d8d8ff"/>
          <path d="M39 49 97 0 69 62Z" fill="#fff"/>
        </g>
        <path d="M117 70l2 8 8 2-8 2-2 8-2-8-8-2 8-2Z M430 139l1.4 6 6 1.4-6 1.4-1.4 6-1.4-6-6-1.4 6-1.4Z" fill="#d4d3ff"/>
        <circle cx="370" cy="27" r="2" fill="#d9dcff"/>
        <circle cx="337" cy="176" r="1.6" fill="#c4beff"/>
      </svg>
    </div>
  );
}

export default function ContactPage() {
  const [feedback, setFeedback] = useState("");
  const address = useRef(null);
  const reset = useRef();

  useLayoutEffect(() => {
    const previous = document.title;
    document.title = "Contact | Mridula Prabhakar";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => { document.title = previous; };
  }, []);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Email copied");
    } catch {
      if (!address.current) return;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(address.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      setFeedback("Use Copy on the selected address");
    }
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setFeedback(""), 3000);
  };

  return (
    <main className="reach" aria-labelledby="reach-heading">
      <ContactArt />
      <div className="site-container reach-inner">
        <div className="reach-profile">
          <img src={portrait} width="58" height="58" alt="" />
          <div>
            <p>Mridula Prabhakar</p>
            <span><Icon name="pin"/>Boston, Massachusetts</span>
          </div>
        </div>
        <h1 id="reach-heading">Let’s <span>connect.</span></h1>
        <p className="reach-intro">
          I’m open to PhD opportunities and collaborations in trustworthy AI
          and software reliability. Questions about my work are always welcome.
        </p>
        <div className="reach-email">
          <a className="reach-mail" aria-label={email} href={`mailto:${email}`}>
            <Icon name="mail"/><span ref={address}>{email.split("@")[0]}@<wbr/>{email.split("@")[1]}</span>
          </a>
          <button type="button" className="reach-copy" onClick={copyEmail}
            aria-label="Copy email address" data-feedback={Boolean(feedback)}
            data-copied={feedback === "Email copied"}>
            <Icon name={feedback === "Email copied" ? "check" : "copy"}/>
            <span className="reach-tip" aria-hidden="true">{feedback || "Copy email"}</span>
          </button>
          <span className="reach-status" role="status">{feedback}</span>
        </div>
        <nav className="reach-links" aria-label="Professional profiles and CV">
          <a href="https://www.linkedin.com/in/mridula-prabhakar-b28b24208/"
            target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faLinkedin}/>LinkedIn
          </a>
          <a href="https://github.com/mridulapbk08" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub}/>GitHub
          </a>
          <a href="https://drive.google.com/drive/u/0/folders/1sv9Zdnla2z7ygnnqWq-Dox7FNtsKktBR"
            target="_blank" rel="noopener noreferrer">
            <Icon name="cv"/><span><span className="reach-academic">Academic </span>CV</span>
          </a>
        </nav>
      </div>
    </main>
  );
}
