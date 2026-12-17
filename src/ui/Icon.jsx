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
var ICONS = {
  station: (
    <Fragment>
      <path d="M3 10 12 4l9 6" />
      <path d="M5 10v9M19 10v9M3 19h18" />
      <rect x="9" y="12" width="6" height="7" rx="1" />
      <circle cx="12" cy="8.5" r="1" />
    </Fragment>
  ),
  cottage: (
    <Fragment>
      <path d="M3 12 12 5l9 7" />
      <path d="M5.5 10.5V20h13v-9.5" />
      <path d="M16 7.5V4.5h2.5v5" />
      <path d="M10 20v-5h4v5" />
    </Fragment>
  ),
  campus: (
    <Fragment>
      <path d="M3 9.5 12 5l9 4.5z" />
      <path d="M5 11v7M9.5 11v7M14.5 11v7M19 11v7" />
      <path d="M3 20h18" />
    </Fragment>
  ),
  briefcase: (
    <Fragment>
      <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
      <path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2" />
      <path d="M3 12.5h18" />
      <path d="M11 12.5v2h2v-2" />
    </Fragment>
  ),
  gears: (
    <Fragment>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6" />
      <circle cx="12" cy="12" r="6.2" />
    </Fragment>
  ),
  telescope: (
    <Fragment>
      <path d="m4 13 12-6.5 2 3.6-12 6.4z" />
      <path d="m16 6.5 2.6-1.4 2 3.6-2.6 1.4" />
      <path d="M10 14.5 7.5 21M11 14l3 7" />
      <circle cx="10.5" cy="13.5" r="1" />
    </Fragment>
  ),
  trophy: (
    <Fragment>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 6H4.5v1.5A3 3 0 0 0 7.5 10.5M17 6h2.5v1.5a3 3 0 0 1-3 3" />
      <path d="M12 14v3.5M8.5 20.5h7l-1-3h-5z" />
    </Fragment>
  ),
  frame: (
    <Fragment>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="m6.5 16 4-4.5 3 3 2-2 2.5 3.5" />
      <circle cx="15.5" cy="9" r="1.3" />
    </Fragment>
  ),
  envelope: (
    <Fragment>
      <rect x="3" y="6" width="18" height="12.5" rx="2" />
      <path d="m3.5 7 8.5 6.5L20.5 7" />
    </Fragment>
  ),
};
export function Icon({ icon, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[icon]}
    </svg>
  );
}
