/* Service Worker – macht die App offline nutzbar (z. B. im Gym ohne Empfang). */
const VERSION = '7bf927bc6b';
const CACHE = `cache-${VERSION}`;
const PRECACHE = [
  "./",
  "./assets/app-KMAD7DII.js",
  "./assets/app-dc408504f7.css",
  "./assets/scan-worker-2Y7J6V5L.js",
  "./fonts/bricolage-latin-ext-standard.woff2",
  "./fonts/bricolage-latin-standard.woff2",
  "./fonts/inter-400.woff",
  "./fonts/inter-500.woff",
  "./fonts/inter-600.woff",
  "./fonts/inter-700.woff",
  "./fonts/inter-display-500.woff",
  "./fonts/inter-display-600.woff",
  "./fonts/literata-latin-400-italic.woff2",
  "./fonts/literata-latin-500-normal.woff2",
  "./fonts/literata-latin-600-normal.woff2",
  "./fonts/literata-latin-ext-400-italic.woff2",
  "./fonts/literata-latin-ext-500-normal.woff2",
  "./fonts/literata-latin-ext-600-normal.woff2",
  "./icons/leben-192.png",
  "./icons/leben-512.png",
  "./icons/leben-apple-180.png",
  "./icons/leben-favicon-32.png",
  "./icons/leben-favicon-48.png",
  "./icons/leben-favicon.svg",
  "./icons/leben-herz.png",
  "./icons/leben-maskable-512.png",
  "./manifest.webmanifest"
];
const NAV_TIMEOUT_MS = 3500;
/* Große, selten geänderte Dateien (Übungsbilder, 3D-Modell): nicht vorab, sondern beim ersten Ansehen speichern.
   Eigener Cache, der Updates überlebt – geänderte Dateien bekommen einen neuen Ordnernamen. */
const MEDIA = 'media-v1';
/* Die 3D-Figur (rund 1 MB) kommt gleich nach der Installation im Hintergrund, damit sie beim ersten Öffnen schon da ist. */
const MEDIA_FILES = ["./media/3d3/figur-dunkel.webp","./media/3d3/figur-hell.webp","./media/3d3/koerper.bin"];

async function precacheMedia() {
  const cache = await caches.open(MEDIA);
  const want = MEDIA_FILES.map((f) => new URL(f, self.location).href);
  for (const url of want) if (!(await cache.match(url))) await cache.add(url);
  // Frühere Fassungen der Figur werden nicht mehr gebraucht
  const old = (await cache.keys()).filter((r) => /\/media\/3d\d*\//.test(r.url) && !want.includes(r.url));
  await Promise.all(old.map((r) => cache.delete(r)));
}
/* Geographie: alle Flaggen schon bei der Installation speichern (echter Offline-Modus). Eigener Speicher, der nur
   bei geänderten Flaggen neu angelegt wird – unveränderte Flaggen werden bei Updates nicht erneut geladen. */
const GEO = 'geo-2235cac12b';
const GEO_FILES = ["./geo/flags/x-ab.svg?v=9144345c73","./geo/flags/af.svg?v=fc326ebb96","./geo/flags/af-2021.svg?v=95b0f7f331","./geo/flags/eg.svg?v=031b7bebb4","./geo/flags/al.svg?v=3f241fb4f5","./geo/flags/dz.svg?v=35fe9924da","./geo/flags/ad.svg?v=643c49d312","./geo/flags/ao.svg?v=c1b3fb116d","./geo/flags/ag.svg?v=93e3952fcf","./geo/flags/gq.svg?v=88d8921155","./geo/flags/ar.svg?v=dafb5bc654","./geo/flags/am.svg?v=1eb2190d96","./geo/flags/az.svg?v=f16a9688b2","./geo/flags/et.svg?v=f1feaa7f77","./geo/flags/au.svg?v=821360d5d8","./geo/flags/bs.svg?v=6d4af8fbc0","./geo/flags/bh.svg?v=bfa65642e5","./geo/flags/bd.svg?v=453b90fee6","./geo/flags/bb.svg?v=85ba0b3ff5","./geo/flags/by.svg?v=d4bf35a695","./geo/flags/be.svg?v=95933c385c","./geo/flags/bz.svg?v=5237485112","./geo/flags/bj.svg?v=03e7fd7828","./geo/flags/bt.svg?v=bfbf299f9e","./geo/flags/bo.svg?v=714854e370","./geo/flags/ba.svg?v=2b379399e3","./geo/flags/bw.svg?v=c0972de37f","./geo/flags/br.svg?v=041479c6a9","./geo/flags/bn.svg?v=11c704ce42","./geo/flags/bg.svg?v=9c02319807","./geo/flags/bf.svg?v=ab95314190","./geo/flags/bi.svg?v=6beb4b95b9","./geo/flags/cv.svg?v=49b9ee8c82","./geo/flags/cl.svg?v=ca4d50dcf3","./geo/flags/cn.svg?v=5fce7409cd","./geo/flags/ck.svg?v=f71173eaef","./geo/flags/cr.svg?v=fe4927d79e","./geo/flags/ci.svg?v=86101b1e1c","./geo/flags/dk.svg?v=f27c3fa734","./geo/flags/cd.svg?v=c862865e11","./geo/flags/de.svg?v=44a4580e94","./geo/flags/dm.svg?v=2b4ef1688f","./geo/flags/do.svg?v=abf70de356","./geo/flags/dj.svg?v=3c59dd181f","./geo/flags/ec.svg?v=b6579b12e0","./geo/flags/sv.svg?v=20bf4c3b91","./geo/flags/er.svg?v=71b773bfa5","./geo/flags/ee.svg?v=2ec2c11b0d","./geo/flags/sz.svg?v=ff1aba207b","./geo/flags/fj.svg?v=e2c0c872c0","./geo/flags/fi.svg?v=644a2d69b1","./geo/flags/fr.svg?v=e949902c76","./geo/flags/ga.svg?v=43e2be0bce","./geo/flags/gm.svg?v=1f95fb77a8","./geo/flags/ge.svg?v=0be14c9858","./geo/flags/gh.svg?v=777bffbb84","./geo/flags/gd.svg?v=a2068c160d","./geo/flags/gr.svg?v=d65b82614f","./geo/flags/gt.svg?v=46f3b0c5a8","./geo/flags/gn.svg?v=4932e18d83","./geo/flags/gw.svg?v=198766a42c","./geo/flags/gy.svg?v=680182ee72","./geo/flags/ht.svg?v=3512c10d45","./geo/flags/hn.svg?v=9b16a4626a","./geo/flags/in.svg?v=95d7239707","./geo/flags/id.svg?v=2ab57d2d41","./geo/flags/iq.svg?v=2a3ac265b9","./geo/flags/ir.svg?v=c1d6eb64f7","./geo/flags/ie.svg?v=96c46e68d8","./geo/flags/is.svg?v=225f2c249c","./geo/flags/il.svg?v=a573241096","./geo/flags/it.svg?v=c939e50605","./geo/flags/jm.svg?v=ebad0857b4","./geo/flags/jp.svg?v=35e785339e","./geo/flags/ye.svg?v=a92f398918","./geo/flags/jo.svg?v=7a044c4d0f","./geo/flags/kh.svg?v=d3e7df02fd","./geo/flags/cm.svg?v=858909de38","./geo/flags/ca.svg?v=afe6921891","./geo/flags/kz.svg?v=bcf331e5a9","./geo/flags/qa.svg?v=92a082037f","./geo/flags/ke.svg?v=4e750d2b4a","./geo/flags/kg.svg?v=d6baff517b","./geo/flags/ki.svg?v=ddefae7f5a","./geo/flags/co.svg?v=85fd47e9d0","./geo/flags/km.svg?v=0ffec041c6","./geo/flags/xk.svg?v=9c6ee498a2","./geo/flags/hr.svg?v=220af373c5","./geo/flags/cu.svg?v=40bf19be47","./geo/flags/kw.svg?v=b550075b6f","./geo/flags/la.svg?v=4d8b2ffd9f","./geo/flags/ls.svg?v=5a7712cdaa","./geo/flags/lv.svg?v=cf4a4e4291","./geo/flags/lb.svg?v=ad184d36e7","./geo/flags/lr.svg?v=278a8dc305","./geo/flags/ly.svg?v=f2a61cb086","./geo/flags/li.svg?v=b103062879","./geo/flags/lt.svg?v=9743f78018","./geo/flags/lu.svg?v=57c7d95e31","./geo/flags/mg.svg?v=a302a82027","./geo/flags/mw.svg?v=2d982e9605","./geo/flags/my.svg?v=53b0aa224b","./geo/flags/mv.svg?v=45f64c4eec","./geo/flags/ml.svg?v=ae9516c41b","./geo/flags/mt.svg?v=a5c2eee915","./geo/flags/ma.svg?v=576f97976d","./geo/flags/mh.svg?v=36253e5f47","./geo/flags/mr.svg?v=fd71583686","./geo/flags/mu.svg?v=37ba98746c","./geo/flags/mx.svg?v=bcfebaa9d9","./geo/flags/fm.svg?v=1b77fbb8bd","./geo/flags/md.svg?v=267604cb30","./geo/flags/mc.svg?v=28d1941e74","./geo/flags/mn.svg?v=b7ccaa99a7","./geo/flags/me.svg?v=53761b9661","./geo/flags/mz.svg?v=391e69a467","./geo/flags/mm.svg?v=b96625d297","./geo/flags/na.svg?v=33c2a98ecf","./geo/flags/nr.svg?v=473c54044f","./geo/flags/np.svg?v=98b33ea847","./geo/flags/nz.svg?v=e4b1bc62d8","./geo/flags/ni.svg?v=fdb152e6dc","./geo/flags/nl.svg?v=9c2a624a9c","./geo/flags/ne.svg?v=841f8f4579","./geo/flags/ng.svg?v=29a8a7fff1","./geo/flags/nu.svg?v=0bfeee17c7","./geo/flags/kp.svg?v=0d8021dcac","./geo/flags/mk.svg?v=f9a526edef","./geo/flags/x-nc.svg?v=414ee6b521","./geo/flags/no.svg?v=be906b906b","./geo/flags/om.svg?v=5081a7ff12","./geo/flags/at.svg?v=82b0a6991d","./geo/flags/pk.svg?v=d6ace20003","./geo/flags/ps.svg?v=df299146fa","./geo/flags/pw.svg?v=d6d41e2af2","./geo/flags/pa.svg?v=464fc8f974","./geo/flags/pg.svg?v=6ee1b87f3e","./geo/flags/py.svg?v=f564b33791","./geo/flags/pe.svg?v=4358cec747","./geo/flags/ph.svg?v=b0010e0b5f","./geo/flags/pl.svg?v=c6a5131abf","./geo/flags/pt.svg?v=211074edc5","./geo/flags/cg.svg?v=79b0117de7","./geo/flags/rw.svg?v=4b2b50d1a7","./geo/flags/ro.svg?v=57e1c4d27f","./geo/flags/ru.svg?v=eb1dbd977f","./geo/flags/sb.svg?v=c893758e49","./geo/flags/zm.svg?v=5a49c51dc8","./geo/flags/ws.svg?v=3b7f004e35","./geo/flags/sm.svg?v=050539f131","./geo/flags/st.svg?v=4bf0fca47d","./geo/flags/sa.svg?v=b0b36326e3","./geo/flags/se.svg?v=350fa9d502","./geo/flags/ch.svg?v=47547c9ed8","./geo/flags/sn.svg?v=c9fb30d11c","./geo/flags/rs.svg?v=e0a8bff6ee","./geo/flags/sc.svg?v=b55c102d24","./geo/flags/sl.svg?v=21d7e0663d","./geo/flags/zw.svg?v=81548edd2e","./geo/flags/sg.svg?v=261a4507c0","./geo/flags/sk.svg?v=de60b8f1ba","./geo/flags/si.svg?v=11b1d1a264","./geo/flags/so.svg?v=dcae884cb3","./geo/flags/x-sl.svg?v=8457c77f4b","./geo/flags/es.svg?v=5545d8dde1","./geo/flags/lk.svg?v=eea9217df8","./geo/flags/kn.svg?v=c1b62da9d8","./geo/flags/lc.svg?v=79d6eec405","./geo/flags/vc.svg?v=91dd575f76","./geo/flags/za.svg?v=90a3147fd9","./geo/flags/sd.svg?v=1f7504f8d4","./geo/flags/kr.svg?v=d8ec2a77a3","./geo/flags/x-os.svg?v=6a418feb68","./geo/flags/ss.svg?v=40337cecf5","./geo/flags/sr.svg?v=1dc6655865","./geo/flags/sy.svg?v=60bdbf2beb","./geo/flags/tj.svg?v=46508117e0","./geo/flags/tw.svg?v=11a8acaecf","./geo/flags/tz.svg?v=88760e4ce5","./geo/flags/th.svg?v=f137bb494e","./geo/flags/tl.svg?v=086a0f3226","./geo/flags/tg.svg?v=f31b0ce8ca","./geo/flags/to.svg?v=2a85421fae","./geo/flags/x-tn.svg?v=9b9c57450d","./geo/flags/tt.svg?v=71f6d39d7e","./geo/flags/td.svg?v=46d9a78622","./geo/flags/cz.svg?v=b68e2109de","./geo/flags/tn.svg?v=0e8dd5d1b2","./geo/flags/tr.svg?v=5a47e932cd","./geo/flags/tm.svg?v=f0bf471d0f","./geo/flags/tv.svg?v=837c091d57","./geo/flags/ug.svg?v=3b2508f07d","./geo/flags/ua.svg?v=77e3eb29bb","./geo/flags/hu.svg?v=2e52f26ef4","./geo/flags/uy.svg?v=34b6a66756","./geo/flags/uz.svg?v=0d3896a849","./geo/flags/vu.svg?v=fa167fcd88","./geo/flags/va.svg?v=59ac80ec65","./geo/flags/ve.svg?v=facdf9d399","./geo/flags/ae.svg?v=2eb3d53df8","./geo/flags/us.svg?v=1daaa17db7","./geo/flags/gb.svg?v=e00a356422","./geo/flags/vn.svg?v=175120e06b","./geo/flags/eh.svg?v=3a41cb5d77","./geo/flags/cf.svg?v=b42b5c220c","./geo/flags/cy.svg?v=6b7eb910db"];

/* Nährwert-Datenbank: Die deutschen Grundlebensmittel (rund 0,5 MB komprimiert) liegen sofort bereit, Produkte und
   internationale Einträge werden beim ersten Suchen gespeichert. Der Name enthält den Stand der Daten: Nach einem
   Datenbank-Update verschwindet der alte Speicher, normale App-Updates laden nichts neu. */
const NUTRI = 'naehrwerte-2026-12-22';
const NUTRI_BASE = './naehrwerte/2026-12-22/';
const NUTRI_MAX = 1500;

async function precacheNutri() {
  const url = new URL(`${NUTRI_BASE}bls.json`, self.location).href;
  const cache = await caches.open(NUTRI);
  if (!(await cache.match(url))) await cache.add(url);
}

async function trimNutri(cache) {
  const keys = await cache.keys();
  // Älteste Produktteile zuerst; Grunddatenbank bleibt
  const parts = keys.filter((r) => /\/off\//.test(r.url));
  if (parts.length > NUTRI_MAX) await Promise.all(parts.slice(0, parts.length - NUTRI_MAX).map((r) => cache.delete(r)));
}

async function precacheGeo() {
  const cache = await caches.open(GEO);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const missing = GEO_FILES.map((f) => new URL(f, self.location).href).filter((u) => !have.has(u));
  await cache.addAll(missing);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)),
      // Ein Ausfall hier verhindert das Update nicht; die App lädt fehlende Flaggen nach und zeigt den Stand an.
      precacheGeo().catch(() => undefined),
    ]).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      // Offline-Videos der früheren Videothek (seit 10.4.3 entfernt) gehören dem Nutzer: nicht löschen
      await Promise.all(keys.filter((k) => k !== CACHE && k !== MEDIA && k !== GEO && k !== NUTRI && !k.startsWith('leben-videothek') && !k.startsWith('leben-post')).map((k) => caches.delete(k)));
      await self.clients.claim();
      // Erst nach der Übernahme und ohne darauf zu warten: Ein langsames Netz soll kein Update aufhalten
      precacheMedia().catch(() => undefined);
      precacheNutri().catch(() => undefined);
    })(),
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Seitenaufrufe: zuerst Netz (für Updates), bei schlechtem Empfang sofort aus dem Cache.
  if (request.mode === 'navigate') {
    // Nur die App selbst. Andere Dateien (z. B. der Kurzbefehl) lädt der Browser direkt, sonst lägen sie danach als Startseite im Cache
    const home = new URL('./', self.location).pathname;
    if (url.pathname !== home && url.pathname !== `${home}index.html`) return;
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          // am Browser-Zwischenspeicher vorbei (GitHub Pages erlaubt 10 Minuten): sonst startet nach einem Update noch die alte Seite
          const response = await withTimeout(fetch(new Request(request, { cache: 'no-cache' })), NAV_TIMEOUT_MS);
          if (response.ok) cache.put('./', response.clone());
          return response;
        } catch {
          return (await cache.match('./')) || (await cache.match('./index.html')) || Response.error();
        }
      })(),
    );
    return;
  }

  if (/\/geo\/flags\//.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(GEO);
        const cached = (await cache.match(request)) || (await caches.match(request));
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch {
          return Response.error();
        }
      })(),
    );
    return;
  }

  if (/\/naehrwerte\//.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(NUTRI);
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok) event.waitUntil(cache.put(request, response.clone()).then(() => trimNutri(cache)).catch(() => undefined));
          return response;
        } catch {
          return Response.error();
        }
      })(),
    );
    return;
  }

  if (/\/media\//.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA);
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch {
          return Response.error();
        }
      })(),
    );
    return;
  }

  // Statische Dateien: Cache zuerst (Dateinamen enthalten einen Hash).
  event.respondWith(
    (async () => {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok && /\/(assets|fonts|icons)\//.test(url.pathname)) {
          const cache = await caches.open(CACHE);
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        return Response.error();
      }
    })(),
  );
});

// Tippen auf die Wecker-Benachrichtigung: vorhandenes Fenster nach vorne holen, sonst App öffnen.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const c of all) {
        if ('focus' in c) {
          try {
            return await c.focus();
          } catch {
            /* weiter */
          }
        }
      }
      return self.clients.openWindow ? self.clients.openWindow('./#/schlaf') : undefined;
    })(),
  );
});
