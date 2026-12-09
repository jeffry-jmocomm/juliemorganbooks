// Every non-essential script on the site is registered here and only runs
// after the visitor opts in to its category. To add a pixel or analytics tag,
// add an entry below. Do NOT paste tracking snippets anywhere else.
import type { ConsentCategory } from "./consent";

export interface Tracker {
  id: string;
  category: ConsentCategory;
  load: () => void;
  /** Best-effort cleanup. The page reloads after an opt-out to finish the job. */
  unload?: () => void;
}

function loadMailerLite() {
  if (document.getElementById("mailerlite-inline")) return;
  const s = document.createElement("script");
  s.id = "mailerlite-inline";
  // Official MailerLite Universal snippet, unchanged, injected only after consent
  s.text = `
    (function(m,a,i,l,e,r){ m['MailerLiteObject']=e;function f(){
    var c={ a:arguments,q:[]};var r=this.push(c);return "number"!=typeof r?r:f.bind(c.q);}
    f.q=f.q||[];m[e]=m[e]||f.bind(f.q);m[e].q=m[e].q||f.q;r=a.createElement(i);
    var _=a.getElementsByTagName(i)[0];r.async=1;r.src=l+'?v'+(~~(new Date().getTime()/1000000));
    _.parentNode.insertBefore(r,_);})(window, document, 'script', 'https://static.mailerlite.com/js/universal.js', 'ml');
    var ml_account = ml('accounts', '715527', 'a7t4r9e7x4', 'load');
  `;
  document.head.appendChild(s);
}

function unloadMailerLite() {
  document.getElementById("mailerlite-inline")?.remove();
  document
    .querySelectorAll('script[src*="mailerlite.com"]')
    .forEach((el) => el.remove());
  const win = window as unknown as Record<string, unknown>;
  delete win.ml;
  delete win.MailerLiteObject;
  // Clear cookies set by the MailerLite script
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (/^(ml|_ml|mailerlite)/i.test(name)) {
      document.cookie = `${name}=; max-age=0; path=/`;
    }
  });
}

export const TRACKERS: Tracker[] = [
  {
    // Email marketing platform: powers the BookFunnel popup and signup forms
    id: "mailerlite",
    category: "marketing",
    load: loadMailerLite,
    unload: unloadMailerLite,
  },
  // Example for Google Analytics 4 (analytics category):
  // { id: "ga4", category: "analytics", load: () => { /* inject gtag.js with your ID */ } },
  // Example for a Meta Pixel (marketing category):
  // { id: "meta-pixel", category: "marketing", load: () => { /* inject fbq */ } },
];
