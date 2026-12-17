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
// Local stand-in for the production lantern endpoints (Vercel serverless
// functions whose source is not shipped to the browser):
//   GET  /api/lanterns -> 200 { lanterns: [{ id, message, name, country, at }] }
//   POST /api/lantern  -> 201 { id } | 4xx { error: 'empty'|'long'|'name'|'rate'|... }
// Lanterns live in memory for the lifetime of the dev server.
import { randomUUID } from 'node:crypto';

const LIMITS = { message: 80, name: 20 };

function readJson(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        resolve(null);
      }
    });
  });
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export default function lanternApi() {
  const lanterns = [];
  return {
    name: 'dev-lantern-api',
    configureServer(server) {
      server.middlewares.use('/api/lanterns', (req, res, next) => {
        if (req.method !== 'GET') return next();
        send(res, 200, { lanterns: lanterns.slice(0, 30) });
      });
      server.middlewares.use('/api/lantern', async (req, res, next) => {
        if (req.method !== 'POST' || (req.url && req.url !== '/' && req.url !== '')) return next();
        const body = await readJson(req);
        const message = typeof body?.message === 'string' ? body.message.trim() : '';
        const name = typeof body?.name === 'string' ? body.name.trim() : '';
        if (!message) return send(res, 400, { error: 'empty' });
        if ([...message].length > LIMITS.message) return send(res, 400, { error: 'long' });
        if ([...name].length > LIMITS.name) return send(res, 400, { error: 'name' });
        const lantern = { id: randomUUID(), message, name: name || null, country: null, at: new Date().toISOString() };
        lanterns.unshift(lantern);
        send(res, 201, { id: lantern.id });
      });
    },
  };
}
