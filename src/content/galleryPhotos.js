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
var galleryFiles = {
  "01": {
    src: "/gallery/01.webp",
    thumb: "/gallery/thumbs/01.webp",
    w: 1280,
    h: 852,
    tint: "#373938",
  },
  "02": {
    src: "/gallery/02.webp",
    thumb: "/gallery/thumbs/02.webp",
    w: 1600,
    h: 1200,
    tint: "#484c48",
  },
  "03": {
    src: "/gallery/03.webp",
    thumb: "/gallery/thumbs/03.webp",
    w: 960,
    h: 1280,
    tint: "#1f1f1b",
  },
  "04": {
    src: "/gallery/04.webp",
    thumb: "/gallery/thumbs/04.webp",
    w: 900,
    h: 784,
    tint: "#5a4f43",
  },
};
export function galleryPhoto(t, n, r) {
  let i = galleryFiles[t];
  if (!i) {
    throw Error(
      `Gallery photo ${t} has no files: add its files to public/gallery and list it in galleryFiles`,
    );
  }
  return {
    id: t,
    ...i,
    alt: n,
    ...(r
      ? {
          caption: r,
        }
      : {}),
  };
}
