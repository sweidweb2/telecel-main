/**
 * First-visit intro (once per browser session): a tiny "connecting" handshake
 * between the visitor and Telecel Global, then the surface lifts like a
 * curtain to reveal the page.
 *
 * Driven by a small inline script (not React state) so it starts at first
 * paint and stays skippable before hydration on slow devices. Skipped for
 * reduced motion, repeat visits in the session, and no-JS.
 */

const SEEN_KEY = "tg-intro-seen";

const LINES = [
  "Dialling in",
  "Finding the shortest route to you",
  "Politely overtaking the undersea traffic",
  "Connected",
];

const LINE_MS = 700;
const LIFT_MS = 850;

const SCRIPT = `(function(){
var d=document,h=d.documentElement,el=d.currentScript&&d.currentScript.previousElementSibling;
function seen(){try{sessionStorage.setItem("${SEEN_KEY}","1")}catch(e){}}
try{if(sessionStorage.getItem("${SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){h.dataset.introSeen="1";return}}catch(e){h.dataset.introSeen="1";return}
if(!el)return;
var lines=${JSON.stringify(LINES)},line=el.querySelector("[data-intro-line]"),surface=el.querySelector("[data-intro-surface]"),timers=[],lifted=false;
h.style.overflow="hidden";
function show(i){line.dataset.state=i===lines.length-1?"connected":"busy";line.querySelector("[data-intro-text]").textContent=lines[i];line.style.animation="none";void line.offsetWidth;line.style.animation="";}
function done(){seen();h.style.overflow="";h.dataset.introSeen="1";removeEventListener("keydown",lift);}
function lift(){if(lifted)return;lifted=true;timers.forEach(clearTimeout);show(lines.length-1);el.dataset.connected="";surface.dataset.phase="lifting";setTimeout(done,${LIFT_MS});}
for(var i=1;i<lines.length;i++)(function(i){timers.push(setTimeout(function(){show(i);if(i===lines.length-1)el.dataset.connected=""},i*${LINE_MS}))})(i);
timers.push(setTimeout(lift,${LINES.length * LINE_MS + 150}));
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
        aria-hidden="true"
        suppressHydrationWarning
        className="site-intro fixed inset-0 z-[90] cursor-pointer select-none"
      >
        <div
          data-intro-surface=""
          suppressHydrationWarning
          className="site-intro-surface absolute inset-x-0 -top-24 bottom-0 grid place-items-center rounded-b-[48px] border-b border-hairline bg-surface px-6 pt-24 shadow-[0_30px_80px_rgba(0,0,0,0.14)]"
        >
          <div className="flex w-full max-w-md flex-col items-center gap-8 text-center">
            <svg
              viewBox="0 0 240 48"
              className="w-72 text-muted-foreground sm:w-96"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* visitor */}
              <circle cx="16" cy="24" r="7" />
              <circle cx="16" cy="24" r="2" fill="currentColor" stroke="none" />
              {/* route */}
              <path
                className="site-intro-route"
                d="M28 24 H80 Q92 24 92 12 H148 Q160 12 160 24 H212"
                pathLength={1}
              />
              {/* Telecel Global terminal — turns red on "Connected" */}
              <g className="site-intro-terminal">
                <rect x="212" y="14" width="20" height="20" />
                <circle
                  cx="222"
                  cy="24"
                  r="2.5"
                  fill="currentColor"
                  stroke="none"
                />
              </g>
              {/* packet */}
              <circle
                r="3.5"
                className="site-intro-packet text-brand"
                fill="currentColor"
                stroke="none"
              />
            </svg>

            <p
              data-intro-line=""
              data-state="busy"
              suppressHydrationWarning
              className="site-intro-line min-h-6 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase sm:text-sm"
            >
              <span className="site-intro-check mr-2 inline-block size-1.5 rounded-full bg-brand align-middle" />
              <span data-intro-text="" suppressHydrationWarning>
                {LINES[0]}
              </span>
              <span className="site-intro-dots" />
            </p>

            <p className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground/70 uppercase">
              Telecel Global · click to skip
            </p>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
