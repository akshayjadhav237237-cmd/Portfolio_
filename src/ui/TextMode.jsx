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
import { useEffect } from "react";
import { content } from "../content/content.js";
import { parentStopOf } from "../content/helpers.js";
import { replaceHash } from "../routing/hash.js";
import { ContactLinks, Maybe } from "./ContactLinks.jsx";
import { CornerButtons } from "./CornerButtons.jsx";
import { StopContent } from "./StopContent.jsx";
import textStyles from "./TextMode.module.css";
var { profile, stops, ui } = content;
var Un = stops.filter((e) => e.building !== "homeStation");
var Wn = (e) => `text-${e}`;
var Gn = (e) => `text-item-${e}`;
function Kn(e) {
  let t = document.getElementById(e);
  if (t) {
    t.scrollIntoView({
      block: "start",
    });
    t.focus({
      preventScroll: true,
    });
  }
}
export function TextMode({ section: e, noWebGL = false, onBack }) {
  useEffect(() => {
    document.documentElement.classList.add(textStyles.scrollRoot);
    return () => document.documentElement.classList.remove(textStyles.scrollRoot);
  }, []);
  useEffect(() => {
    if (e) {
      Kn(Wn(e));
    } else {
      window.scrollTo(0, 0);
    }
  }, [e]);
  let r = (e) => {
    replaceHash(
      {
        kind: "text",
        section: e,
      },
      "replace",
    );
    Kn(Wn(e));
  };
  let i = (e) => {
    let t = parentStopOf(e);
    if (t) {
      replaceHash(
        {
          kind: "text",
          section: t,
        },
        "replace",
      );
    }
    Kn(Gn(e));
  };
  return (
    <div className={textStyles.page}>
      <CornerButtons onContact={() => r("contact")} />
      <header className={textStyles.header}>
        <h1>{profile.name}</h1>
        <p className={textStyles.intro}>
          <Maybe value={profile.intro} />
        </p>
        {noWebGL && (
          <p className={textStyles.notice} role="note">
            {ui.text.webglNotice}
          </p>
        )}
        <ContactLinks />
        <div className={textStyles.tools}>
          {!noWebGL && onBack && (
            <button type="button" className="btn btn-primary" onClick={onBack}>
              {ui.text.back}
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
            {ui.text.print}
          </button>
        </div>
      </header>
      <nav className={textStyles.toc} aria-labelledby="text-contents">
        <h2 id="text-contents">{ui.text.contents}</h2>
        <ol>
          {Un.map((e) => (
            <li key={e.id}>
              <a
                href={`#/text/${e.id}`}
                onClick={(t) => {
                  t.preventDefault();
                  r(e.id);
                }}
              >
                {e.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <main className={textStyles.main}>
        {Un.map((e) => (
          <section
            id={Wn(e.id)}
            className={textStyles.section}
            aria-labelledby={`${Wn(e.id)}-title`}
            tabIndex={-1}
            key={e.id}
          >
            <h2 id={`${Wn(e.id)}-title`}>{e.title}</h2>
            <StopContent stop={e} mode="text" onRelated={i} anchorPrefix="text-item-" />
          </section>
        ))}
      </main>
      {!noWebGL && onBack && (
        <footer className={textStyles.footer}>
          <button type="button" className="btn btn-primary" onClick={onBack}>
            {ui.text.back}
          </button>
        </footer>
      )}
    </div>
  );
}
