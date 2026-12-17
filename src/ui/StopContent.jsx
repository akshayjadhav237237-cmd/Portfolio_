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
import { Fragment } from "react/jsx-runtime";
import { content } from "../content/content.js";
import { formatSpan, isTodo, itemTitle } from "../content/helpers.js";
import { ContactLinks, Maybe, isShown, shownOnly } from "./ContactLinks.jsx";
import { ItemCard } from "./ItemCard.jsx";
import { Lanterns } from "./Lanterns.jsx";
import { hasText } from "./Loader.jsx";
import { Postcard } from "./Postcard.jsx";
import bodyStyles from "./content.module.css";
var { profile, education, skills, achievements, gallery, ui } = content;
export function StopContent({
  stop,
  mode,
  openItem = null,
  onToggleItem,
  onRelated: i,
  homeActions,
  anchorPrefix,
  selectedSkill = null,
  onSkill,
  onGallery,
}) {
  switch (stop.building) {
    case "homeStation":
      return (
        <div className={bodyStyles.body}>
          <h3 className={bodyStyles.name}>{profile.name}</h3>
          <p className={bodyStyles.lead}>
            <Maybe value={profile.intro} />
          </p>
          <p className={bodyStyles.hint}>{ui.home.hint}</p>
          {homeActions}
          <ContactLinks />
        </div>
      );
    case "cottage":
      return (
        <div className={bodyStyles.body}>
          {isShown(profile.photo.src) && (
            <img
              className={bodyStyles.photo}
              src={profile.photo.src}
              alt={profile.photo.alt}
              loading="lazy"
            />
          )}
          {isShown(profile.bio) && (
            <p className={bodyStyles.lead}>
              <Maybe value={profile.bio} />
            </p>
          )}
          {shownOnly(profile.interests).length > 0 && (
            <section>
              <h3>{ui.about.interests}</h3>
              <ul className={bodyStyles.chips}>
                {shownOnly(profile.interests).map((e) => (
                  <li key={e}>
                    <Maybe value={e} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      );
    case "campusHall":
      return (
        <div className={bodyStyles.body}>
          {education.map((e) => (
            <article className={bodyStyles.entry} data-open={true} key={e.id}>
              <header>
                <h3>{e.school}</h3>
                {(e.qualification || e.field) && (
                  <p className={bodyStyles.role}>
                    {[e.qualification, e.field].filter(hasText).join(", ")}
                  </p>
                )}
                <p className={bodyStyles.meta}>
                  {formatSpan(e.start, e.end)}
                  {isShown(e.location) && (
                    <Fragment>
                      {" "}
                      · <Maybe value={e.location} />
                    </Fragment>
                  )}
                </p>
              </header>
              {isShown(e.minor) && (
                <p>
                  {ui.education.minor}: <Maybe value={e.minor} />
                </p>
              )}
              {e.scores.length > 0 && (
                <dl className={bodyStyles.scores} aria-label={ui.education.scores}>
                  {e.scores.map((e) => (
                    <div key={e.label}>
                      <dt>{e.label}</dt>
                      <dd>
                        <Maybe value={e.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {shownOnly(e.coursework).length > 0 && (
                <section>
                  <h4>{ui.education.coursework}</h4>
                  <ul className={bodyStyles.chips}>
                    {shownOnly(e.coursework).map((e) => (
                      <li key={e}>
                        <Maybe value={e} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </article>
          ))}
        </div>
      );
    case "cluster":
      return (
        <div className={bodyStyles.body}>
          {(stop.childIds ?? []).map((e) => (
            <ItemCard
              id={e}
              collapsible={mode === "card"}
              expanded={openItem === e}
              onToggle={onToggleItem}
              onRelated={i}
              anchorId={anchorPrefix ? `${anchorPrefix}${e}` : undefined}
              key={e}
            />
          ))}
        </div>
      );
    case "observatory":
      return (
        <div className={bodyStyles.body}>
          {onSkill && <p className={bodyStyles.hint}>{ui.skills.showInGarden}</p>}
          {skills.map((e) => (
            <section className={bodyStyles.entry} data-open={true} key={e.id}>
              <h3>{e.name}</h3>
              <ul className={bodyStyles.skills}>
                {e.skills.map((e) => {
                  let t = shownOnly(e.usedIn);
                  return (
                    <li key={e.id}>
                      {onSkill ? (
                        <button
                          type="button"
                          className={bodyStyles.skillButton}
                          aria-pressed={selectedSkill === e.id}
                          onClick={() => onSkill(e.id)}
                        >
                          {e.name}
                        </button>
                      ) : (
                        <span className={bodyStyles.skillName}>{e.name}</span>
                      )}
                      {t.length > 0 && (
                        <span className={bodyStyles.meta}>
                          {" "}
                          {ui.skills.usedIn}:{" "}
                          {t.map((e, t) => (
                            <span key={e}>
                              {t > 0 && ", "}
                              <Maybe value={isTodo(e) ? e : itemTitle(e)} />
                            </span>
                          ))}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      );
    case "trophyHall":
      return (
        <div className={bodyStyles.body}>
          {achievements.map((e) => (
            <article className={bodyStyles.entry} data-open={true} key={e.id}>
              <header>
                <h3>{e.title}</h3>
                {isShown(e.year) && (
                  <p className={bodyStyles.meta}>
                    <Maybe value={e.year} />
                  </p>
                )}
              </header>
              <ul>
                {shownOnly(e.results).map((e) => (
                  <li key={e}>
                    <Maybe value={e} />
                  </li>
                ))}
              </ul>
              {isShown(e.details) && (
                <p>
                  <Maybe value={e.details} />
                </p>
              )}
            </article>
          ))}
        </div>
      );
    case "galleryHouse":
      if (gallery.length === 0) {
        return (
          <div className={bodyStyles.body}>
            <p className={bodyStyles.lead}>{ui.gallery.placeholder}</p>
          </div>
        );
      } else if (mode === "card") {
        return (
          <div className={bodyStyles.body}>
            <ul className={bodyStyles.photoRow}>
              {gallery.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className={bodyStyles.photoButton}
                    onClick={() => onGallery?.(e.id)}
                  >
                    <img
                      src={e.thumb}
                      alt={e.alt}
                      width={e.w}
                      height={e.h}
                      loading="lazy"
                      decoding="async"
                      style={{
                        backgroundColor: e.tint,
                      }}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <p>
              <button type="button" className="btn btn-ghost" onClick={() => onGallery?.(null)}>
                {ui.gallery.open}
              </button>
            </p>
          </div>
        );
      } else {
        return (
          <div className={bodyStyles.body}>
            <ul className={bodyStyles.thumbs}>
              {gallery.map((e) => (
                <li key={e.id}>
                  <figure>
                    <a href={e.src}>
                      <img
                        src={e.thumb}
                        alt={e.alt}
                        width={e.w}
                        height={e.h}
                        loading="lazy"
                        decoding="async"
                        style={{
                          backgroundColor: e.tint,
                        }}
                      />
                    </a>
                    {isShown(e.caption) && (
                      <figcaption>
                        <Maybe value={e.caption} />
                      </figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        );
      }
    case "postOffice":
      return (
        <div className={bodyStyles.body}>
          <ContactLinks detailed={true} />
          {mode === "card" && <Postcard />}
          {mode === "card" && <Lanterns />}
        </div>
      );
  }
}
