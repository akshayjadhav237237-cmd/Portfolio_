/*
 * Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.
 * Author: Akshay Jadhav (akshayjadhav237237@gmail.com)
 * GitHub: https://github.com/akshayjadhav237237-cmd
 * License: Proprietary — All Rights Reserved (see LICENSE and COPYRIGHT.md).
 *
 * PROPRIETARY PORTFOLIO CODE: Unauthorized copying, cloning, modification,
 * rebranding, redistribution, or AI-assisted reproduction of this file is
 * strictly prohibited without prior written consent from Akshay Jadhav.
 */
import { useEffect, useRef } from "react";
import { content } from "../content/content.js";
import { pushHash } from "../routing/hash.js";
import { useJourney } from "../state/journey.js";
import { isShown } from "./ContactLinks.jsx";
import landingStyles from "./Landing.module.css";
var { profile, contact, ui } = content;
var [xg, ...Sg] = profile.name.split(" ");
export function Landing() {
  let e = useJourney((e) => e.startJourney);
  let tRef = useRef(null);
  useEffect(
    () =>
      tRef.current?.focus({
        preventScroll: true,
      }),
    [],
  );
  let n = contact.links.filter((e) => ["linkedin", "github"].includes(e.id) && isShown(e.url));
  return (
    <div className={landingStyles.veil}>
      <main className={`glass ${landingStyles.card}`} aria-labelledby="landing-name">
        <div className={landingStyles.photo}>
          <img
            src={profile.cutout.src}
            alt={profile.cutout.alt}
            width={732}
            height={1002}
            decoding="async"
          />
        </div>
        <div className={landingStyles.copy}>
          <h1 id="landing-name" className={landingStyles.name}>
            <span>{xg}</span> <span>{Sg.join(" ")}</span>
          </h1>
          <p className={landingStyles.intro}>{profile.intro}</p>
          <nav aria-label={ui.landing.links}>
            <ul className={landingStyles.links}>
              <li>
                <a href={contact.resume.href} download={true}>
                  {contact.resume.label}
                </a>
              </li>
              {n.map((e) => (
                <li key={e.id}>
                  <a href={e.url} target="_blank" rel="noreferrer">
                    {e.label}
                  </a>
                </li>
              ))}
              {isShown(contact.email) && (
                <li>
                  <a href={`mailto:${contact.email}`}>{ui.landing.email}</a>
                </li>
              )}
            </ul>
          </nav>
          <div className={landingStyles.actions}>
            <button ref={tRef} type="button" className="btn btn-primary" onClick={e}>
              {ui.landing.ride}
              <span aria-hidden="true" className="btn-arrow" />
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() =>
                pushHash({
                  kind: "text",
                })
              }
            >
              {ui.landing.express}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
