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
export function TrainGlyph({ size = 32 }) {
  return (
    <svg
      width={size}
      height={(size * 24) / 32}
      viewBox="0 0 32 24"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="7" width="10" height="9" rx="1.5" fill="var(--roof)" />
      <rect x="2" y="5" width="12" height="2.5" rx="1" fill="var(--iron)" />
      <rect x="12" y="10" width="15" height="6" rx="3" fill="var(--deep)" />
      <rect x="21" y="5" width="3" height="5.5" rx="1" fill="var(--iron)" />
      <rect x="5.5" y="9" width="5" height="3.5" rx="1" fill="var(--lantern)" />
      <path d="M27 16h3l-2-3" fill="var(--brass)" />
      <circle cx="8" cy="18.5" r="3.2" fill="var(--iron)" />
      <circle cx="16" cy="19" r="2.6" fill="var(--iron)" />
      <circle cx="23" cy="19" r="2.6" fill="var(--iron)" />
      <circle cx="8" cy="18.5" r="1.1" fill="var(--brass)" />
    </svg>
  );
}
