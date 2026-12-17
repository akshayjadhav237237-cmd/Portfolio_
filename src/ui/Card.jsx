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
import { lazy, useCallback, useEffect, useId, useRef } from "react";
import { useShallow } from "zustand/react/shallow";
import { content } from "../content/content.js";
import { fill, parentStopOf, stopById } from "../content/helpers.js";
import { useFocusTrap } from "../hooks/useFocusTrap.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useViewportHeight, useViewportWidth } from "../hooks/useViewport.js";
import { useLanterns } from "../lanterns/lanterns.js";
import { pushHash } from "../routing/hash.js";
import { an, useJourney } from "../state/journey.js";
import { Wa } from "./layout.js";
import { SheetHandle, useSheet, useSwipe } from "./sheet.jsx";
import { StopContent } from "./StopContent.jsx";
import cardStyles from "./Card.module.css";
var n_ = content.ui;
var r_ = (e) => `card-item-${e}`;
export function CardHost() {
  let { card: e, screen } = useJourney(
    useShallow((e) => ({
      card: e.card,
      screen: e.screen,
    })),
  );
  let n = useViewportWidth();
  let r = useViewportHeight();
  if (!e || screen !== "journey") {
    return null;
  }
  let i = Wa(n, r);
  if (i.kind === "side") {
    return <Card card={e} width={i.cardWidth} key={e.stop} />;
  } else {
    return <SheetCard card={e} key={e.stop} />;
  }
}
function useCardStep() {
  let e = useJourney((e) => e.next);
  let t = useJourney((e) => e.previous);
  return (n) => (n === "next" ? e() : t());
}
function SheetCard({ card: e }) {
  let t = useSheet(
    useJourney((e) => e.closeCard),
    useCardStep(),
  );
  let n = useLanterns((e) => e.composing);
  let { reveal } = t;
  useEffect(() => {
    if (n) {
      reveal();
    }
  }, [n, reveal]);
  return <Card card={e} sheet={t} />;
}
function Card({ card, width, sheet: n }) {
  let r = useReducedMotion();
  let i = useSwipe(useCardStep());
  let a = n ? n.swipe : i.swipe;
  let o = n ? n.dragProps : i.dragProps;
  let s = useId();
  let cRef = useRef(null);
  let lRef = useRef(null);
  let { closeCard, next, setCardItem, travelTo, nextStop, skill, showSkill, openGallery } =
    useJourney(
      useShallow((e) => ({
        closeCard: e.closeCard,
        next: e.next,
        setCardItem: e.setCardItem,
        travelTo: e.travelTo,
        nextStop: an(e, 1),
        skill: e.skill,
        showSkill: e.showSkill,
        openGallery: e.openGallery,
      })),
    );
  let y = stopById(card.stop);
  let b = useCallback(() => closeCard(), [closeCard]);
  useFocusTrap(cRef, b);
  useEffect(() => {
    if (!card.item) {
      return;
    }
    let t = document.getElementById(r_(card.item));
    let n = lRef.current;
    if (t && n) {
      n.scrollTo({
        top: t.offsetTop - n.offsetTop - 8,
        behavior: r ? "auto" : "smooth",
      });
    }
  }, [card.item, r]);
  let ee = (t) => setCardItem(card.item === t ? null : t);
  let te = (e) => {
    let t = parentStopOf(e);
    if (t) {
      travelTo(t, e);
    }
  };
  let ne = n
    ? {
        "--sheet": n.share,
      }
    : {
        width: width,
      };
  let x = n?.peeked ?? false;
  return (
    <div
      ref={cRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={s}
      tabIndex={-1}
      className={`glass ${cardStyles.card} ${n ? cardStyles.sheet : cardStyles.dock}`}
      data-dragging={n?.dragging || undefined}
      data-reduced={r || undefined}
      data-hud-panel={true}
      style={ne}
    >
      {n && <SheetHandle sheet={n} />}
      <header
        className={cardStyles.head}
        {...o}
        onClick={n?.headClick}
        data-swiping={a !== 0 || undefined}
      >
        <div
          className={cardStyles.titleRow}
          style={
            a
              ? {
                  "--swipe": `${a}px`,
                }
              : undefined
          }
        >
          <h2 id={s} className={cardStyles.title}>
            {y.title}
          </h2>
          <p className={cardStyles.platform}>
            {fill(n_.card.platform, {
              platform: y.platform,
            })}
          </p>
        </div>
      </header>
      <div ref={lRef} className={cardStyles.scroll} inert={x}>
        <StopContent
          stop={y}
          mode="card"
          openItem={card.item}
          onToggleItem={ee}
          onRelated={te}
          anchorPrefix="card-item-"
          selectedSkill={skill}
          onSkill={(e) => showSkill(skill === e ? null : e)}
          onGallery={openGallery}
          homeActions={
            <p>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  pushHash({
                    kind: "text",
                  })
                }
              >
                {n_.landing.express}
              </button>
            </p>
          }
        />
      </div>
      <footer className={cardStyles.footer} inert={x}>
        <button type="button" className={`btn btn-primary ${cardStyles.primary}`} onClick={next}>
          {fill(n_.card.continue, {
            stop: stopById(nextStop).title,
          })}
          <span aria-hidden="true" className="btn-arrow" />
        </button>
        <button type="button" className="btn btn-ghost" onClick={b}>
          {n_.card.close}
        </button>
      </footer>
    </div>
  );
}
export var c_ = 900;
export var l_ = () => import("./GalleryOverlay.jsx");
export var GalleryOverlay = lazy(l_);
