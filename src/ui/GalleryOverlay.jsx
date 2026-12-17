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
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Fragment } from "react/jsx-runtime";
import { useShallow } from "zustand/react/shallow";
import { content } from "../content/content.js";
import {
  SWIPE,
  classifySwipe,
  galleryIndex,
  isGalleryItem,
  isGalleryStop,
  neighbourIndexes,
  stepGallery,
} from "../content/galleryNav.js";
import { fill } from "../content/helpers.js";
import { useFocusTrap } from "../hooks/useFocusTrap.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { COARSE_POINTER } from "../scene/Stage.jsx";
import { useJourney } from "../state/journey.js";
import { Maybe, isShown } from "./ContactLinks.jsx";
import styles from "./GalleryOverlay.module.css";
var { gallery, ui } = content;
var w = content.stops.find((e) => isGalleryStop(e.id))?.title ?? "";
function GalleryWall({ covered, onOpen, onClose }) {
  let r = useReducedMotion();
  let iRef = useRef(null);
  let c = useId();
  useFocusTrap(iRef, onClose);
  return (
    <div
      ref={iRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={c}
      tabIndex={-1}
      className={styles.grid}
      data-reduced={r || undefined}
      inert={covered}
    >
      <div className={styles.gridInner}>
        <header className={styles.gridHead}>
          <div>
            <h2 id={c} className={styles.title}>
              {w}
            </h2>
            <p className={styles.count}>
              {fill(ui.gallery.count, {
                count: gallery.length,
              })}
            </p>
          </div>
          <button
            type="button"
            className={styles.round}
            aria-label={ui.gallery.close}
            onClick={onClose}
          >
            <span className={styles.cross} aria-hidden="true" />
          </button>
        </header>
        <ul className={styles.wall}>
          {gallery.map((e) => (
            <li
              className={styles.cell}
              style={{
                "--ar": e.w / e.h,
              }}
              key={e.id}
            >
              <button type="button" className={styles.frame} onClick={() => onOpen(e.id)}>
                <img
                  src={e.thumb}
                  alt={e.alt}
                  width={e.w}
                  height={e.h}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{
                    backgroundColor: e.tint,
                  }}
                />
              </button>
              {isShown(e.caption) && (
                <p className={styles.cellCaption}>
                  <Maybe value={e.caption} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
var { gallery: E, ui: D } = content;
function Lightbox({ photo, onShow, onClose }) {
  let r = useReducedMotion();
  let cRef = useRef(null);
  let lRef = useRef(null);
  let pRef = useRef(null);
  let xRef = useRef(null);
  let [stateS, setStateS] = useState(null);
  let [stateW, setStateW] = useState(0);
  let [stateO, setStateO] = useState(() => new Set());
  useFocusTrap(cRef, onClose);
  let A = galleryIndex(photo);
  let j = E[A];
  let M = E.length;
  let N = useCallback(
    (n) => {
      if (!(M < 2)) {
        setStateW(n);
        onShow(stepGallery(photo, n));
      }
    },
    [photo, onShow, M],
  );
  let P = useCallback((e) => setStateO((t) => (t.has(e) ? t : new Set(t).add(e))), []);
  useEffect(() => {
    let e = (e) => {
      if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          N(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          N(-1);
        }
      }
    };
    document.addEventListener("keydown", e);
    return () => document.removeEventListener("keydown", e);
  }, [N]);
  useEffect(() => {
    for (let t of neighbourIndexes(photo)) {
      let e = new Image();
      e.decoding = "async";
      e.src = E[galleryIndex(t)].src;
    }
  }, [photo]);
  useEffect(() => {
    let t = pRef.current;
    if (t?.complete && t.naturalWidth > 0) {
      P(photo);
    }
  }, [photo, P]);
  let F = (e) => {
    if (e.button !== 0 || xRef.current) {
      return;
    }
    let t = e.target instanceof Element ? e.target : null;
    xRef.current = {
      x: e.clientX,
      y: e.clientY,
      t: e.timeStamp,
      pointer: e.pointerId,
      onPhoto: !!t?.closest("[data-photo]"),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  let I = (e) => {
    let t = xRef.current;
    if (!t || t.pointer !== e.pointerId) {
      return;
    }
    let n = e.clientX - t.x;
    let r = e.clientY - t.y;
    setStateS(
      Math.abs(n) >= Math.abs(r)
        ? {
            dx: M > 1 ? n : n * 0.25,
            dy: 0,
          }
        : {
            dx: 0,
            dy: Math.max(0, r),
          },
    );
  };
  let L = (e) => {
    let t = xRef.current;
    if (!t || t.pointer !== e.pointerId) {
      return;
    }
    xRef.current = null;
    setStateS(null);
    let r = lRef.current?.getBoundingClientRect();
    let i = e.clientX - t.x;
    let a = e.clientY - t.y;
    let o = classifySwipe({
      dx: i,
      dy: a,
      ms: e.timeStamp - t.t,
      width: r?.width ?? window.innerWidth,
      height: r?.height ?? window.innerHeight,
    });
    if (o === "next") {
      N(1);
    } else if (o === "previous") {
      N(-1);
    } else if (o === "close" || (Math.hypot(i, a) < SWIPE.tap && !t.onPhoto)) {
      onClose();
    }
  };
  let R = () => {
    xRef.current = null;
    setStateS(null);
  };
  let z = stateS
    ? {
        "--dx": `${stateS.dx}px`,
        "--dy": `${stateS.dy}px`,
      }
    : undefined;
  let B = {
    "--ar": j.w / j.h,
    "--from": stateW,
  };
  return (
    <div
      ref={cRef}
      role="dialog"
      aria-modal="true"
      aria-label={D.gallery.lightbox}
      tabIndex={-1}
      className={styles.lightbox}
      data-reduced={r || undefined}
    >
      <div className={styles.bar}>
        <div className={styles.barText}>
          <p className={styles.counter} aria-live="polite">
            {fill(D.gallery.counter, {
              n: A + 1,
              total: M,
            })}
          </p>
          {M > 1 && (
            <p className={styles.hint}>{COARSE_POINTER ? D.gallery.hintTouch : D.gallery.hint}</p>
          )}
        </div>
        <button
          type="button"
          className={styles.round}
          aria-label={D.gallery.close}
          onClick={onClose}
        >
          <span className={styles.cross} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={lRef}
        className={styles.stage}
        style={z}
        data-dragging={stateS ? true : undefined}
        onPointerDown={F}
        onPointerMove={I}
        onPointerUp={L}
        onPointerCancel={R}
      >
        <figure className={styles.figure} style={B} data-step={stateW || undefined} key={j.id}>
          <div
            className={styles.photo}
            data-photo={true}
            style={{
              backgroundColor: j.tint,
            }}
          >
            <img
              className={styles.under}
              src={j.thumb}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <img
              ref={pRef}
              className={styles.full}
              src={j.src}
              alt={j.alt}
              width={j.w}
              height={j.h}
              decoding="async"
              draggable={false}
              data-loaded={stateO.has(j.id) || undefined}
              onLoad={() => P(j.id)}
            />
          </div>
          {isShown(j.caption) && (
            <figcaption className={styles.caption}>
              <Maybe value={j.caption} />
            </figcaption>
          )}
        </figure>
      </div>
      {M > 1 && (
        <Fragment>
          <button
            type="button"
            className={`${styles.round} ${styles.side} ${styles.prev}`}
            aria-label={D.gallery.previous}
            onClick={() => N(-1)}
          >
            <span className={`${styles.chevron} ${styles.left}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.round} ${styles.side} ${styles.next}`}
            aria-label={D.gallery.next}
            onClick={() => N(1)}
          >
            <span className={styles.chevron} aria-hidden="true" />
          </button>
        </Fragment>
      )}
    </div>
  );
}
function GalleryOverlay() {
  let {
    open,
    photo: t,
    closeGallery,
    setCardItem,
  } = useJourney(
    useShallow((e) => ({
      open:
        e.galleryOpen &&
        e.screen === "journey" &&
        e.destination === null &&
        e.card !== null &&
        isGalleryStop(e.card.stop),
      photo: e.card && isGalleryItem(e.card.item) ? e.card.item : null,
      closeGallery: e.closeGallery,
      setCardItem: e.setCardItem,
    })),
  );
  let a = useCallback(() => setCardItem(null), [setCardItem]);
  if (open) {
    return (
      <Fragment>
        <GalleryWall covered={t !== null} onOpen={setCardItem} onClose={closeGallery} />
        {t && <Lightbox photo={t} onShow={setCardItem} onClose={a} />}
      </Fragment>
    );
  } else {
    return null;
  }
}
export default GalleryOverlay;
