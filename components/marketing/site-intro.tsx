/**
 * First-visit intro (once per browser session), in three beats:
 *   1. a tilted, bobbing signal "mascot" with "Connecting you…" dots,
 *   2. big one-line hellos that replace each other,
 *   3. the surface lifts like a curtain and the page fades up beneath.
 *
 * Driven by a small inline script (not React state) so it starts at first
 * paint and is skippable before hydration. Repeat visits in the session and
 * no-JS skip it; reduced motion gets a calm fade. Add ?intro to replay.
 */

const SEEN_KEY = "tg-intro-seen";

const LINES = [
  "Hi, we're Telecel Global.",
  "We keep operators, enterprises and institutions talking.",
  "Networks, cloud, security, IoT and messaging.",
  "One partner. Let's get you connected.",
];

const BOOT_MS = 1200;
const LINE_MS = 1000;
const LIFT_MS = 900;

const SCRIPT = `(function(){
var d=document,h=d.documentElement,el=d.currentScript&&d.currentScript.previousElementSibling;
var force=/[?&]intro(=|&|$)/.test(location.search);
try{if(!force&&sessionStorage.getItem("${SEEN_KEY}")){h.dataset.introSeen="1";return}}catch(e){if(!force){h.dataset.introSeen="1";return}}
if(!el)return;
var lines=${JSON.stringify(LINES)},line=el.querySelector("[data-intro-line]"),timers=[],lifted=false;
h.style.overflow="hidden";
function say(i){line.textContent=lines[i];line.dataset.last=i===lines.length-1?"1":"";line.classList.remove("is-in");void line.offsetWidth;line.classList.add("is-in");}
function done(){try{sessionStorage.setItem("${SEEN_KEY}","1")}catch(e){}h.style.overflow="";h.dataset.introSeen="1";removeEventListener("keydown",lift);}
function lift(){if(lifted)return;lifted=true;timers.forEach(clearTimeout);el.dataset.phase="lift";h.dataset.introReveal="1";setTimeout(done,${LIFT_MS});setTimeout(function(){delete h.dataset.introReveal},${LIFT_MS + 1400});}
timers.push(setTimeout(function(){el.dataset.phase="talk";say(0)},${BOOT_MS}));
for(var i=1;i<lines.length;i++)(function(i){timers.push(setTimeout(function(){say(i)},${BOOT_MS}+i*${LINE_MS}))})(i);
timers.push(setTimeout(lift,${BOOT_MS + LINES.length * LINE_MS + 200}));
el.addEventListener("click",lift);addEventListener("keydown",lift);
})();`;

export function SiteIntro() {
  return (
    <>
      <noscript>
        <style>{"[data-site-intro]{display:none!important}"}</style>
      </noscript>
      <div
        data-site-intro=""
        data-phase="boot"
        aria-hidden="true"
        suppressHydrationWarning
        className="site-intro fixed inset-0 z-[90] cursor-pointer overflow-hidden select-none"
      >
        <div className="site-intro-surface absolute inset-x-0 -top-32 bottom-0 rounded-b-[56px] bg-surface shadow-[0_30px_80px_rgba(0,0,0,0.16)]">
          <div className="absolute inset-x-0 top-32 bottom-0 grid place-items-center px-6 text-center">
            <div className="flex w-full flex-col items-center">
              {/* Mascot: a little signal tower that won't stop broadcasting */}
              <div className="site-intro-mascot">
                <svg
                  viewBox="0 0 120 120"
                  className="size-28 lg:size-36"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="5"
                >
                  <g
                    className="site-intro-waves text-foreground/35"
                    stroke="currentColor"
                  >
                    <path className="w1" d="M40 44 A24 24 0 0 0 40 76" />
                    <path className="w2" d="M28 34 A38 38 0 0 0 28 86" />
                    <path className="w1" d="M80 44 A24 24 0 0 1 80 76" />
                    <path className="w2" d="M92 34 A38 38 0 0 1 92 86" />
                  </g>
                  <path
                    d="M60 68 L48 110 M60 68 L72 110 M52 96 H68"
                    stroke="currentColor"
                    className="text-foreground"
                  />
                  <circle cx="60" cy="60" r="12" className="fill-brand" />
                  <circle cx="56" cy="56" r="3" className="fill-white/80" />
                </svg>
              </div>

              <div className="mt-6 grid min-h-[7rem] w-full max-w-3xl place-items-center">
                <p className="site-intro-boot col-start-1 row-start-1 text-sm font-medium text-muted-foreground sm:text-base">
                  Connecting you
                  <span className="site-intro-dot">.</span>
                  <span className="site-intro-dot">.</span>
                  <span className="site-intro-dot">.</span>
                </p>
                <p
                  data-intro-line=""
                  suppressHydrationWarning
                  className="site-intro-line col-start-1 row-start-1 font-heading text-3xl leading-tight font-medium text-balance text-foreground sm:text-5xl"
                />
              </div>
            </div>
          </div>
          <p className="absolute inset-x-0 bottom-8 text-center font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
            Click or press any key to skip
          </p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
