import { useId } from "react";
import { Fragment } from "react/jsx-runtime";
import { content } from "../content/content.js";
import { findItem, formatSpan, itemTitle } from "../content/helpers.js";
import { CaseStudy } from "./CaseStudy.jsx";
import { Maybe, isShown } from "./ContactLinks.jsx";
import bodyStyles from "./content.module.css";
var En = content.ui.card;
export function ItemCard({ id: e, collapsible, expanded, onToggle, onRelated, anchorId }) {
  let o = useId();
  let s = findItem(e);
  if (!s) {
    return null;
  }
  let c = s.kind === "job" ? s.job.caseStudy : s.project.caseStudy;
  let l = (s.kind === "job" ? s.job.relatedIds : s.project.relatedIds) ?? [];
  let u = !collapsible || expanded;
  return (
    <article className={bodyStyles.entry} id={anchorId} data-open={u || undefined}>
      {s.kind === "job" ? (
        <header>
          <h3>
            {s.job.company}
            {s.job.formerly && <span className={bodyStyles.formerly}> ({s.job.formerly})</span>}
            {s.job.tag && <span className={bodyStyles.formerly}> ({s.job.tag})</span>}
          </h3>
          <p className={bodyStyles.role}>
            <Maybe value={s.job.role} />
          </p>
          <p className={bodyStyles.meta}>
            {formatSpan(s.job.start, s.job.end)}
            {isShown(s.job.location) && (
              <Fragment>
                {" "}
                · <Maybe value={s.job.location} />
              </Fragment>
            )}
            {isShown(s.job.team) && (
              <Fragment>
                {" "}
                · <Maybe value={s.job.team} />
              </Fragment>
            )}
          </p>
        </header>
      ) : (
        <header>
          <h3>{s.project.name}</h3>
          {isShown(s.project.tagline) && (
            <p className={bodyStyles.tagline}>
              <Maybe value={s.project.tagline} />
            </p>
          )}
          <p className={bodyStyles.meta}>
            <Maybe value={s.project.role} />
          </p>
        </header>
      )}
      {isShown(s.kind === "job" ? s.job.summary : s.project.summary) && (
        <p className={bodyStyles.summary}>
          <Maybe value={s.kind === "job" ? s.job.summary : s.project.summary} />
        </p>
      )}
      {c && collapsible && (
        <button
          type="button"
          className={bodyStyles.disclosure}
          aria-expanded={u}
          aria-controls={o}
          onClick={() => onToggle?.(e)}
        >
          <span aria-hidden="true" className={bodyStyles.chevron} />
          {u ? En.hideCaseStudy : En.readCaseStudy}
        </button>
      )}
      {c && (
        <div id={o} hidden={!u} className={bodyStyles.region}>
          {u && <CaseStudy study={c} />}
        </div>
      )}
      {l.length > 0 && (
        <p className={bodyStyles.related}>
          {En.related}:{" "}
          {l.map((e, t) => (
            <span key={e}>
              {t > 0 && ", "}
              <button
                type="button"
                className={bodyStyles.linkButton}
                onClick={() => onRelated?.(e)}
              >
                {itemTitle(e)}
              </button>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}
