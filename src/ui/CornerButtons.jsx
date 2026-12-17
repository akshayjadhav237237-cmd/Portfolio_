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
import { Icon } from "./Icon.jsx";
import cornerStyles from "./CornerButtons.module.css";
var { contact, ui } = content;
export function CornerButtons({ onContact }) {
  return (
    <Fragment>
      <a
        className={`glass ${cornerStyles.corner} ${cornerStyles.left}`}
        href={contact.resume.href}
        download={true}
        data-hud-panel={true}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          <path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 6.5 20V4a.5.5 0 0 1 .5-.5z M14 3.5V8h4 M12 11v6 M9.5 14.5 12 17l2.5-2.5" />
        </svg>
        <span className={cornerStyles.label}>{ui.corner.resume}</span>
      </a>
      <button
        type="button"
        className={`glass ${cornerStyles.corner} ${cornerStyles.right}`}
        onClick={onContact}
        data-hud-panel={true}
      >
        <Icon icon="envelope" size={20} />
        <span className={cornerStyles.label}>{ui.corner.contact}</span>
      </button>
    </Fragment>
  );
}
