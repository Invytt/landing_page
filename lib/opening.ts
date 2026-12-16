/**
 * The home page's opening (components/home/Opening.tsx), decided before
 * anything paints by the inline script in app/layout.tsx. It sets two marks
 * on <html>: data-intro keeps the page under black until the opening's sheet
 * has drawn, data-opening holds the hero's words back ("1") until it lets
 * them in ("in").
 *
 * Once a visit, on the home page only, and never for less motion, in lite
 * mode, or for a link that points further down the page. If the page's own
 * script is late, the page shows itself.
 */
export const OPENING_KEY = "invytt.opening.seen";

/** The film starts moving on this event, once its first frame has been lit. */
export const FILM_GO = "iv:film";

export const OPENING_SCRIPT =
  "try{var d=document.documentElement;" +
  `if(location.pathname==='/'&&!location.hash&&d.dataset.lite!=='1'&&!sessionStorage.getItem('${OPENING_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){` +
  "d.dataset.intro=d.dataset.opening='1';" +
  "setTimeout(function(){if(d.dataset.intro==='1'){delete d.dataset.intro;delete d.dataset.opening}},5000)}}catch(e){}";

/** The hero is still waiting for the opening. */
export function isHeld(): boolean {
  return document.documentElement.dataset.opening === "1";
}
