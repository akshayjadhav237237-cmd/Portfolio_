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
import { isTodo } from "../content/helpers.js";
import bodyStyles from "./content.module.css";
export var isShown = (e) => e !== undefined && e !== "" && (!isTodo(e) || false);
export var shownOnly = (e) => (e ?? []).filter(isShown);
export function Maybe({ value }) {
  if (value === undefined || value === "" || isTodo(value)) {
    return null;
  } else {
    return <Fragment>{value}</Fragment>;
  }
}
var { contact, ui } = content;
export function ContactLinks({ detailed = false }) {
  let t = contact.links.filter((e) => isShown(e.url));
  if (detailed) {
    return (
      <dl className={bodyStyles.contactList}>
        {isShown(contact.email) && (
          <div>
            <dt>{ui.contact.email}</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>
                <Maybe value={contact.email} />
              </a>
            </dd>
          </div>
        )}
        <div>
          <dt>{ui.contact.elsewhere}</dt>
          <dd>
            <ul className={bodyStyles.linkRow}>
              {t.map((e) => (
                <li key={e.id}>
                  <a href={e.url} target="_blank" rel="noreferrer">
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>{contact.resume.label}</dt>
          <dd>
            <a href={contact.resume.href} download={true}>
              {contact.resume.href.replace(/^\//, "")}
            </a>
          </dd>
        </div>
      </dl>
    );
  } else {
    return (
      <ul className={bodyStyles.linkRow}>
        {isShown(contact.email) && (
          <li>
            <a href={`mailto:${contact.email}`}>{ui.contact.email}</a>
          </li>
        )}
        {t.map((e) => (
          <li key={e.id}>
            <a href={e.url} target="_blank" rel="noreferrer">
              {e.label}
            </a>
          </li>
        ))}
        <li>
          <a href={contact.resume.href} download={true}>
            {contact.resume.label}
          </a>
        </li>
      </ul>
    );
  }
}
