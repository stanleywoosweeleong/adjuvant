/* Adjuvant — self-updating service worker.

   No version number to bump. The app opens instantly from the cache, then the
   page sends "check": every shell file is re-fetched, the cache is refreshed,
   and the worker answers with the saved version. The page compares it with its
   own and shows its "new version" toast whenever they differ, on every return
   to the app, so a missed message (iOS pauses home-screen apps) is not final.

   Nothing to bump on deploy: just push. */
"use strict";

var CACHE_PREFIX = "adjuvant-";        /* unique to THIS app — see activate */
var CACHE = "adjuvant-shell";          /* fixed name; never changes between deploys */
var INDEX = "./index.html";
var SCOPE = new URL("./", self.location.href).href;   /* this app's folder on the shared origin */

/* look only in this app's own cache: Cache Storage is shared by every app on the origin */
function cached(req){ return caches.open(CACHE).then(function(c){ return c.match(req); }); }

var SHELL = [
  INDEX,
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-32.png"
];

function sameBytes(a, b){
  if (a.byteLength !== b.byteLength) return false;
  var x = new Uint8Array(a), y = new Uint8Array(b);
  for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
}

/* Fetch one file past the HTTP cache and store it. Resolves true only when a
   copy was already cached and the new one differs. Errors and non-200
   responses leave the cache alone, so a 404/503 can never replace the app. */
function refresh(url){
  return fetch(url, { cache: "no-cache" }).then(function(res){
    if (!res || !res.ok) return false;
    return caches.open(CACHE).then(function(c){
      return c.match(url).then(function(old){
        return Promise.all([
          old ? old.arrayBuffer() : null,
          res.clone().arrayBuffer()
        ]).then(function(b){
          /* the app is one page: never replace a working copy with a cut-off or wrong one
             (a dropped connection, or a captive-portal login page answering with 200) */
          if (url === INDEX && !wholePage(b[1])) return false;
          var changed = !!b[0] && !sameBytes(b[0], b[1]);
          return c.put(url, res).then(function(){ return changed; });
        });
      });
    });
  }).catch(function(){ return false; });
}

/* a complete copy of THIS app's page: starts as an HTML document, ends with </html>, carries a release
   stamp (not a draft's) and this app's own id (other Woo Brothers apps on the same origin share the stamp, not the id) */
var APP_ID = '<meta name="app-id" content="woo-adjuvant">';
/* a release build's stamp (date and id): a draft or dev page ("draft …", "dev") is never saved */
var RELEASE = /<!--BUILD-->\d{4}-\d{2}-\d{2} · [0-9a-f]{7}<!--\/BUILD-->/;
function wholePage(buf){
  var s = new TextDecoder().decode(buf);
  return /^\s*<!doctype html>/i.test(s) && /<\/html>\s*$/i.test(s) &&
         RELEASE.test(s) && s.indexOf(APP_ID) >= 0;
}

/* One refresh at a time: several open windows can each ask to "check" at once; they share the refresh
   already under way instead of writing the same files over each other. */
var running = null;
function refreshShell(){
  if (!running){
    running = Promise.all(SHELL.map(refresh)).then(function(changed){
      running = null;
      return changed[SHELL.indexOf(INDEX)];
    }, function(err){ running = null; throw err; });
  }
  return running;
}

/* install: precache, then take over at once. Safe because the cache name is
   stable — a new worker never strands an open page on a deleted cache. */
self.addEventListener("install", function(e){
  /* the first install must really save index.html: if that fetch fails, fail the
     install so the browser tries again on the next visit, instead of a worker
     that claims to be installed but cannot open the app offline */
  e.waitUntil(refreshShell().then(function(){
    return caches.open(CACHE).then(function(c){ return c.match(INDEX); });
  }).then(function(hit){
    if (!hit) throw new Error("index.html not cached");
    return self.skipWaiting();
  }));
});

/* activate: delete only THIS app's other caches (e.g. old versioned ones).
   Cache Storage is shared by the whole origin — on <user>.github.io that is
   every project page — so never delete caches without our prefix. */
self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return (k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE) ? caches.delete(k) : null;
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

/* fetch:
   - navigations  → the cached app, instantly; network only if nothing is cached
   - same-origin  → cache first, then network, and cache what comes back
   - cross-origin → left alone (API calls etc. are the page's business)
   Freshness is handled by the "check" message, not here. */
/* No cached copy and no network: answer with a plain error response instead
   of a rejected promise (which the browser reports as an uncaught error). */
function offline(){
  return new Response("Offline", { status: 503, statusText: "Offline",
    headers: { "Content-Type": "text/plain" } });
}

self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  /* The app itself, asked for by any name: a page load (of a folder or an
     .html address, not of an icon opened in a tab), the start address
     "./" (Chrome fetches it to check the installed app works offline), or
     "./index.html". All are answered with the saved index.html. */
  /* other apps on the same origin (e.g. /otherapp/…) are not ours to answer or cache */
  if (url.href.indexOf(SCOPE) !== 0) return;
  var scope = SCOPE;
  var isPage = url.pathname.slice(-1) === "/" || /\.html$/.test(url.pathname);
  var isApp = (req.mode === "navigate" && isPage) || url.href === scope ||
              url.href === new URL(INDEX, self.location.href).href;
  if (isApp){
    e.respondWith(
      cached(INDEX).then(function(hit){
        if (hit) return hit;
        return fetch(req).then(function(res){
          if (res.ok){
            var copy = res.clone();
            /* keep the worker alive until the copy is saved; save it only if it is a whole copy of this app
               (not a cut-off page or a login page); a failed save is not an error for the page */
            e.waitUntil(copy.arrayBuffer().then(function(buf){
              if (!wholePage(buf)) return;
              return caches.open(CACHE).then(function(c){
                return c.put(INDEX, new Response(buf, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }));
              });
            }).catch(function(){}));
          }
          return res;
        });
      }).catch(offline)
    );
    return;
  }

  e.respondWith(
    cached(req).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        if (res && res.status === 200 && res.type === "basic"){
          var copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(function(c){ return c.put(req, copy); }).catch(function(){}));
        }
        return res;
      });
    }).catch(offline)
  );
});

/* the release stamp ("2026-12-13 · 4ed96b1") of the saved index.html, or "" if none is saved */
var STAMP = /<!--BUILD-->(\d{4}-\d{2}-\d{2} · [0-9a-f]{7})<!--\/BUILD-->/;
function savedVersion(){
  return cached(INDEX).then(function(hit){ return hit ? hit.arrayBuffer() : null; }).then(function(buf){
    var m = buf && new TextDecoder().decode(buf).match(STAMP); return m ? m[1] : "";
  }).catch(function(){ return ""; });
}

/* Messages from a page:
   - {type:"check"} with a reply port: refresh the shell, then answer with the saved version. The page compares it
     with its own and offers a reload whenever they differ, on every return to the app, so a reply lost while iOS
     paused the app (or a closed bar) is simply asked again next time.
   - {type:"version"} with a reply port: answer with the saved version only (no network).
   - "check" (pages from before this change): refresh, and if index.html changed tell every window "updated". */
self.addEventListener("message", function(e){
  var d = e.data, port = e.ports && e.ports[0];
  var type = d === "check" ? "check" : (d && d.type);
  if (type !== "check" && type !== "version") return;
  var reply = function(){ return port ? savedVersion().then(function(v){ port.postMessage({ type: "saved", version: v }); }) : null; };
  if (type === "version") { e.waitUntil(reply()); return; }
  e.waitUntil(
    refreshShell().catch(function(){ return false; }).then(function(changed){
      return Promise.all([
        changed ? self.clients.matchAll({ type: "window" }).then(function(list){
          list.forEach(function(c){ c.postMessage("updated"); });
        }) : null,
        reply()
      ]);
    })
  );
});
