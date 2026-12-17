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
import { content } from "../content/content.js";
import { Maybe, isShown, shownOnly } from "./ContactLinks.jsx";
import bodyStyles from "./content.module.css";
var wn = content.ui.caseStudy;
export function CaseStudy({ study }) {
  let t = shownOnly(study.whatIDid);
  let n = shownOnly(study.results);
  let r = shownOnly(study.stack);
  let i = (study.links ?? []).filter((e) => isShown(e.url));
  return (
    <div className={bodyStyles.caseStudy}>
      {isShown(study.context) && (
        <section>
          <h4>{wn.context}</h4>
          <p>
            <Maybe value={study.context} />
          </p>
        </section>
      )}
      {isShown(study.users) && (
        <section>
          <h4>{wn.users}</h4>
          <p>
            <Maybe value={study.users} />
          </p>
        </section>
      )}
      {t.length > 0 && (
        <section>
          <h4>{wn.whatIDid}</h4>
          <ul>
            {t.map((e) => (
              <li key={e}>
                <Maybe value={e} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {n.length > 0 && (
        <section>
          <h4>{wn.results}</h4>
          <ul>
            {n.map((e) => (
              <li key={e}>
                <Maybe value={e} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {r.length > 0 && (
        <section>
          <h4>{wn.stack}</h4>
          <ul className={bodyStyles.chips}>
            {r.map((e) => (
              <li key={e}>
                <Maybe value={e} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {(i.length > 0 || isShown(study.linksNote)) && (
        <section>
          <h4>{wn.links}</h4>
          {i.length > 0 ? (
            <ul>
              {i.map((e) => (
                <li key={e.url}>
                  <a href={e.url} target="_blank" rel="noreferrer">
                    <Maybe value={e.label} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Maybe value={study.linksNote} />
            </p>
          )}
        </section>
      )}
    </div>
  );
}
