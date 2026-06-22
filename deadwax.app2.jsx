/* DEADWAX — one-page shop & label site.
   Built on the Underground Press design system bundle. */

const UP = window.UndergroundPressDesignSystem_7511e2;
const { Button, Stamp, LabelTag, Masthead, SectionHeader, InfoBar, Panel, Rule } = UP;

/* resolve a cover: bundled blob (window.__resources) when standalone, else the file path */
const RES = (id, path) => (window.__resources && window.__resources[id]) || path;

/* ---------- catalogue (from brief) ---------- */
const CATALOGUE = [
  { cat: 'DW001', artist: 'Static Hall',  title: 'First Pressing',            format: 'LP · BLACK',        run: 300, price: 22, wax: 'ink-cream' },
  { cat: 'DW004', artist: 'Marco Valdez', title: 'Paintings, Prints & Noise', format: '2×LP · CREAM',      run: 200, price: 28, wax: 'ink-cream' },
  { cat: 'DW006', artist: 'Cold Cuts',    title: 'Basement Tapes',            format: 'LP · RED SPLATTER', run: 150, price: 25, wax: 'red-cream' },
  { cat: 'DW007', artist: 'The Runout',   title: 'New Work 2026',             format: 'LP · YELLOW',       run: 200, price: 24, wax: 'ink-yellow' },
  { cat: 'DW009', artist: 'Lockgroove',   title: 'Side B Forever',            format: '12" · CLEAR',       run: 250, price: 18, wax: 'ink-cream' },
];

const SESSIONS = [
  { day: 'FRI', date: '06', mon: 'MAR', act: 'Cold Cuts',  note: 'Basement Tapes · live to tape' },
  { day: 'FRI', date: '13', mon: 'MAR', act: 'Lockgroove', note: 'All-night DJ set · clear wax only' },
  { day: 'FRI', date: '20', mon: 'MAR', act: 'The Runout', note: 'New Work 2026 · launch session' },
  { day: 'FRI', date: '27', mon: 'MAR', act: 'Static Hall', note: 'Residents b2b · first pressings' },
];

/* ---------- shared bits ---------- */
const cap = (extra) => ({
  font: '600 11px/1 var(--font-utility)', letterSpacing: '3px',
  textTransform: 'uppercase', color: 'var(--gray)', ...extra,
});
const wayfind = (extra) => ({
  font: '700 13px/1 var(--font-utility)', letterSpacing: '2.5px',
  textTransform: 'uppercase', ...extra,
});

/* ---------- FrameButton ----------
   Adapted from the shadcn `frame-button` component to the Underground Press
   palette. Same idea — bordered, tracked, uppercase, with four corner chevron
   markers that shoot outward on hover — but no Tailwind/cn and no motion lib:
   colours come from the design-system vars and the marker motion is pure CSS. */
const FB_STYLE = `
  .fb{position:relative;display:inline-flex;align-items:center;justify-content:center;
    border:2px solid;cursor:pointer;text-decoration:none;text-transform:uppercase;
    font-family:var(--font-utility);font-weight:700;line-height:1;letter-spacing:.18em;
    transition:background .25s,color .25s,filter .25s,transform .12s;white-space:nowrap;outline:none}
  .fb:active{transform:scale(.97)}
  .fb-solid:hover{filter:brightness(.9)}
  .fb-outline:hover{background:var(--fb-fill);color:var(--fb-on)}
  .fb-mark{position:absolute;pointer-events:none;transition:transform .3s ease-out}
  .fb:hover .fb-tl{transform:translate(-5px,-5px)}
  .fb:hover .fb-tr{transform:translate(5px,-5px)}
  .fb:hover .fb-br{transform:translate(5px,5px)}
  .fb:hover .fb-bl{transform:translate(-5px,5px)}
`;

const FBChevron = ({ cls, d, color, style }) => (
  <svg className={'fb-mark ' + cls} width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={style} aria-hidden="true"><path d={d} /></svg>
);

const FB_FILL = { red: 'var(--red)', yellow: 'var(--yellow)', ink: 'var(--ink)', cream: 'var(--cream)' };
const FB_ON   = { red: 'var(--cream)', yellow: 'var(--ink)', ink: 'var(--cream)', cream: 'var(--ink)' };

function FrameButton({ children, tone = 'red', variant = 'solid', size = 'md', mark, type = 'button', style, ...rest }) {
  const fill = FB_FILL[tone] || tone;
  const on   = FB_ON[tone] || 'var(--cream)';
  const pad  = { sm: '11px 20px', md: '14px 26px', lg: '17px 34px' }[size] || '14px 26px';
  const fs   = { sm: 12, md: 13, lg: 15 }[size] || 13;
  const markColor = mark || (variant === 'outline' ? fill : on);
  const off = '-8px';
  const base = {
    padding: pad, fontSize: fs, borderColor: fill,
    background: variant === 'outline' ? 'transparent' : fill,
    color: variant === 'outline' ? fill : on,
    '--fb-fill': fill, '--fb-on': on, ...style,
  };
  return (
    <button type={type} className={'fb fb-' + variant} style={base} {...rest}>
      <FBChevron cls="fb-tl" d="M8 16v-8h8"  color={markColor} style={{ top: off, left: off }} />
      <FBChevron cls="fb-tr" d="M16 16v-8h-8" color={markColor} style={{ top: off, right: off }} />
      <FBChevron cls="fb-br" d="M16 8v8h-8"  color={markColor} style={{ bottom: off, right: off }} />
      <FBChevron cls="fb-bl" d="M8 8v8h8"    color={markColor} style={{ bottom: off, left: off }} />
      {children}
    </button>
  );
}

function Cover({ id, ph, src }) {
  return (
    <image-slot
      id={id}
      src={src}
      placeholder={ph}
      shape="rect"
      style={{ width: '100%', aspectRatio: '1 / 1', borderBottom: '4px solid var(--ink)' }}
    ></image-slot>
  );
}

/* ---------- top nav ---------- */
function NavBar() {
  const links = ['Shop', 'Sessions', 'Label', 'Dispatch'];
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'var(--ink)', borderBottom: '3px solid var(--cream)' }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 18px' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{ background: 'var(--red)', color: 'var(--cream)', font: '20px/1 var(--font-display)', letterSpacing: '1px', padding: '5px 7px 3px' }}>DW</span>
          <span style={{ color: 'var(--cream)', font: '24px/1 var(--font-display)', letterSpacing: '3px' }}>DEADWAX</span>
        </a>
        <nav className="nav-links">
          {links.map((l) => (
            <a key={l} href={'#' + l.toLowerCase()} style={wayfind({ color: 'var(--cream)', paddingBottom: 2, borderBottom: '2px solid transparent' })}
               onMouseEnter={(e) => (e.currentTarget.style.borderBottomColor = 'var(--yellow)')}
               onMouseLeave={(e) => (e.currentTarget.style.borderBottomColor = 'transparent')}>{l}</a>
          ))}
        </nav>
        <a href="#dispatch" style={wayfind({ background: 'var(--yellow)', color: 'var(--ink)', padding: '7px 12px' })}>Join →</a>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero({ accent, layout }) {
  const accFill = accent === 'yellow' ? 'var(--yellow)' : 'var(--red)';
  const accOn = accent === 'yellow' ? 'var(--ink)' : 'var(--cream)';
  const f = CATALOGUE.find((r) => r.cat === 'DW007');
  return (
    <section id="top" className={'dw-hero image-' + (layout === 'left' ? 'left' : 'right')} style={{ borderBottom: '4px solid var(--ink)' }}>
      {/* copy */}
      <div className="hero-copy grain" style={{ order: 1, background: 'var(--ink)', borderRight: '4px solid var(--ink)', padding: 'clamp(28px, 5vw, 64px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, minHeight: 'min(78vh, 720px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={wayfind({ color: 'var(--yellow)' })}>Out Now</span>
          <span style={{ color: 'var(--rule-faint)' }}>·</span>
          <span style={wayfind({ color: 'var(--cream)' })}>{f.cat}</span>
          <LabelTag left={f.format.split(' · ')[0]} right={f.format.split(' · ')[1]} pair="ink-yellow" style={{ border: '2px solid var(--cream)' }} />
        </div>
        <h1 style={{ margin: 0, font: 'var(--font-display)', fontSize: 'clamp(64px, 11vw, 148px)', lineHeight: 0.82, letterSpacing: '2px', color: 'var(--cream)' }}>
          NEW WORK<br /><span style={{ color: accFill }}>2026</span>
        </h1>
        <div style={{ font: '24px/0.95 var(--font-display)', letterSpacing: '3px', color: 'var(--cream)' }}>
          THE RUNOUT
        </div>
        <p style={{ margin: 0, maxWidth: 440, font: 'var(--type-tagline)', color: 'var(--cream)' }}>
          Fourteen tracks cut at the edge of the groove — the sound of a city that never quite stops humming. Pressed once, sleeved by hand.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginTop: 4 }}>
          <FrameButton tone={accent === 'yellow' ? 'yellow' : 'red'} size="lg" mark="var(--cream)">Buy · €{f.price}</FrameButton>
          <FrameButton variant="outline" tone="cream" size="lg" mark="var(--yellow)">Hear Side A</FrameButton>
        </div>
      </div>
      {/* art */}
      <div className="hero-art" style={{ order: 2, position: 'relative', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px, 4vw, 48px)' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>
          <image-slot id="hero-cover" src={RES('coverDW007', 'covers/DW007.png')} placeholder="Drop cover art — DW007" shape="rect"
            style={{ width: '100%', aspectRatio: '1 / 1', border: '4px solid var(--ink)' }}></image-slot>
          <div className="dw-hero-stamp" style={{ position: 'absolute', right: -14, bottom: -14 }}>
            <div style={{ background: accFill, padding: 6 }}>
              <Stamp top="Limited Run" figure="200" bottom="Pressed" size={104} tone={accent === 'yellow' ? 'ink' : 'cream'} figureTone={accent === 'yellow' ? 'ink' : 'cream'} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- release card ---------- */
function ReleaseCard({ r, i, accent }) {
  const featured = r.cat === 'DW007';
  return (
    <article style={{ background: 'var(--cream)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative' }}>
        <Cover id={'cover-' + r.cat} ph={r.cat} src={RES('cover' + r.cat, 'covers/' + r.cat + '.png')} />
        <div style={{ position: 'absolute', top: 0, left: 0 }}>
          <LabelTag left={r.cat} right={r.format.split(' · ')[1]} pair={r.wax} />
        </div>
        {featured && (
          <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--red)', color: 'var(--cream)', ...wayfind(), padding: '6px 9px' }}>★ Featured</div>
        )}
      </div>
      <div style={{ padding: '16px 16px 18px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        <div style={cap()}>{r.artist}</div>
        <div style={{ font: '30px/0.92 var(--font-display)', letterSpacing: '1px', color: 'var(--ink)' }}>{r.title}</div>
        <div style={{ ...cap(), color: 'var(--ink)', marginTop: 2 }}>{r.format} · {r.run} PRESSED</div>
        <div style={{ marginTop: 'auto', paddingTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '2px solid var(--ink)' }}>
          <span style={{ font: '34px/1 var(--font-display)', color: 'var(--red)', letterSpacing: '1px' }}>€{r.price}</span>
          <FrameButton tone="ink" size="sm" mark="var(--red)">Add to Bag</FrameButton>
        </div>
      </div>
    </article>
  );
}

/* ---------- releases section ---------- */
function Releases({ accent }) {
  return (
    <section id="shop" style={{ padding: 'clamp(40px, 6vw, 80px) 18px', background: 'var(--paper)' }}>
      <div className="wrap">
        <SectionHeader number="01" title="NEW RELEASES" style={{ marginBottom: 28 }} />
        <div className="rel-grid">
          {CATALOGUE.map((r, i) => <ReleaseCard key={r.cat} r={r} i={i} accent={accent} />)}
          <div className="dw-crate" style={{ background: 'var(--ink)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: 14, padding: 24, minHeight: 200 }}>
            <div style={{ font: '40px/0.85 var(--font-display)', letterSpacing: '2px', color: 'var(--cream)' }}>DIG THE<br />FULL CRATE</div>
            <p style={{ margin: 0, font: 'var(--type-tagline)', color: 'var(--cream)', maxWidth: 200 }}>Back catalogue, trade-ins and the bargain bin live in the booth.</p>
            <FrameButton tone="yellow" size="md" mark="var(--cream)">Browse All</FrameButton>
          </div>
        </div>
        <div style={{ marginTop: 14, ...cap(), textAlign: 'right' }}>All sleeves photographed in-store · halftone, naturally</div>
      </div>
    </section>
  );
}

/* ---------- in-store sessions ---------- */
function Sessions() {
  return (
    <section id="sessions" className="grain" style={{ background: 'var(--ink)', borderTop: '4px solid var(--ink)', borderBottom: '4px solid var(--ink)', padding: 'clamp(40px, 6vw, 80px) 18px' }}>
      <div className="wrap">
        <SectionHeader number="02" title="IN-STORE SESSIONS" onDark style={{ marginBottom: 10 }} />
        <p style={{ font: 'var(--type-tagline)', color: 'var(--cream)', maxWidth: 520, margin: '0 0 30px' }}>
          Every Friday, 7pm till the needle lifts. Free, loud, and first-come. No guest list — just turn up.
        </p>
        <div className="sessions">
          {SESSIONS.map((s, i) => (
            <div key={i} style={{ background: 'var(--ink)', padding: '22px 18px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div className="vdate" style={{ font: 'var(--font-display)', fontSize: 66, lineHeight: 0.8, color: 'var(--yellow)', letterSpacing: '2px' }}>{s.date}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
                <span style={wayfind({ color: 'var(--cream)' })}>{s.day} · {s.mon}</span>
                <span style={{ font: '26px/0.9 var(--font-display)', letterSpacing: '1px', color: 'var(--cream)' }}>{s.act}</span>
                <span style={{ font: 'var(--type-tagline)', color: 'var(--cream)', opacity: 0.85 }}>{s.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- the label ---------- */
function TheLabel() {
  return (
    <section id="label" style={{ padding: 'clamp(40px, 6vw, 80px) 18px', background: 'var(--paper)' }}>
      <div className="wrap">
        <SectionHeader number="03" title="THE LABEL" style={{ marginBottom: 28 }} />
        <div className="label-grid" style={{ border: '4px solid var(--ink)' }}>
          <div className="grain" style={{ background: 'var(--cream)', padding: 'clamp(28px, 4vw, 52px)', display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center' }}>
            <div className="dw-reveal" style={{ font: '46px/0.85 var(--font-display)', letterSpacing: '2px', color: 'var(--ink)' }}>WHAT IS LEFT<br />TO PRESS?</div>
            <p style={{ margin: 0, font: 'var(--type-tagline)', fontSize: 21, color: 'var(--ink)', maxWidth: 560 }}>
              We press what the majors won't. A hundred and fifty copies, maybe three hundred — cut loud, sleeved by hand, and gone the week they land. The runout groove keeps the count; when it's etched, that's the edition. No reprints, no represses, nothing digital.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <LabelTag left="Est." right="Berlin" pair="red-cream" />
              <LabelTag left="Pressed" right="By Hand" pair="ink-cream" />
            </div>
          </div>
          <div className="screen-print-red" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: 32, borderLeft: '4px solid var(--ink)' }}>
            <Stamp top="Since" figure="'19" bottom="Berlin" size={120} tone="cream" figureTone="cream" />
            <div style={{ display: 'flex', gap: 26, color: 'var(--cream)', textAlign: 'center' }}>
              <div><div style={{ font: '44px/1 var(--font-display)' }}>09</div><div style={cap({ color: 'var(--cream)' })}>Releases</div></div>
              <div><div style={{ font: '44px/1 var(--font-display)' }}>1.9K</div><div style={cap({ color: 'var(--cream)' })}>Records Cut</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- dispatch signup ---------- */
function Dispatch() {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <section id="dispatch" className="screen-print-red" style={{ borderTop: '4px solid var(--ink)', borderBottom: '4px solid var(--ink)', padding: 'clamp(44px, 7vw, 96px) 18px' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 18 }}>
        <span style={wayfind({ color: 'var(--cream)', border: '2px solid var(--cream)', padding: '6px 12px' })}>The Dispatch · Monthly</span>
        <h2 className="dw-dispatch-title" style={{ margin: 0, font: 'var(--font-display)', fontSize: 'clamp(56px, 10vw, 120px)', lineHeight: 0.82, letterSpacing: '2px', color: 'var(--cream)' }}>JOIN THE<br />DISPATCH</h2>
        <p style={{ margin: 0, font: 'var(--type-tagline)', fontSize: 20, color: 'var(--cream)', maxWidth: 480 }}>
          New arrivals, one staff pick, the next pressing — once a month, no hype. Out the door before they sell out.
        </p>
        {sent ? (
          <div style={{ background: 'var(--ink)', color: 'var(--yellow)', ...wayfind(), padding: '16px 24px', marginTop: 8 }}>You're on the list · check your inbox</div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginTop: 8, width: '100%', maxWidth: 560 }}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="YOU@LABEL.COM"
              style={{ flex: '1 1 240px', background: 'var(--cream)', border: '3px solid var(--ink)', padding: '14px 18px', font: '700 15px/1 var(--font-utility)', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--ink)', borderRadius: 0, outline: 'none' }} />
            <FrameButton type="submit" tone="ink" size="lg" mark="var(--cream)">Subscribe</FrameButton>
          </form>
        )}
        <span style={cap({ color: 'var(--cream)', marginTop: 4 })}>No spam · unsubscribe any time · we don't sell the list</span>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer style={{ background: 'var(--ink)' }}>
      <div className="wrap" style={{ padding: 'clamp(32px, 5vw, 60px) 18px 8px', display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ background: 'var(--red)', color: 'var(--cream)', font: '34px/1 var(--font-display)', letterSpacing: '1px', padding: '9px 11px 6px' }}>DW</span>
          <div>
            <div style={{ font: '40px/0.85 var(--font-display)', letterSpacing: '3px', color: 'var(--cream)' }}>DEADWAX</div>
            <div style={cap({ color: 'var(--gray)', marginTop: 6 })}>Records · Noise · The Space Between</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={cap({ color: 'var(--yellow)' })}>The Shop</span>
            <span style={wayfind({ color: 'var(--cream)' })}>Hall 4, Warehouse District</span>
            <span style={wayfind({ color: 'var(--cream)' })}>24 Bergmannstrasse, Berlin</span>
            <span style={wayfind({ color: 'var(--cream)' })}>Thu–Sun · 12pm till late</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={cap({ color: 'var(--yellow)' })}>Find Us</span>
            <a href="#" style={wayfind({ color: 'var(--cream)' })}>Instagram →</a>
            <a href="#" style={wayfind({ color: 'var(--cream)' })}>Bandcamp →</a>
            <a href="#" style={wayfind({ color: 'var(--cream)' })}>Discogs →</a>
          </div>
        </div>
      </div>
      <div style={{ padding: '0 0', marginTop: 18 }}>
        <InfoBar tone="dark" items={['Hall 4 Gallery', 'Warehouse District', 'Berlin', 'Thu–Sun 12 Till Late', 'Sessions Fri 7PM', '© 2026 Deadwax']} style={{ borderTop: '3px solid var(--cream)' }} />
      </div>
    </footer>
  );
}

/* ---------- tweaks defaults ---------- */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroAccent": "red",
  "heroLayout": "right",
  "texture": "full"
}/*EDITMODE-END*/;

/* ---------- root ---------- */
function DeadwaxSite() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.body.className = 'tex-' + t.texture;
  }, [t.texture]);

  /* ---------- GSAP motion ----------
     Poster-press choreography: hero punches in on load (with a stamp that
     lands like it's being struck), then crate, sessions, label and the
     Dispatch headline reveal on scroll. Centralised here so the section
     components stay markup-only; elements opt in via class hooks. */
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    const ctx = gsap.context(() => {
      // — Hero: staggered load-in + cover wipe + stamp strike —
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-copy > *', { yPercent: 18, opacity: 0, duration: 0.7, stagger: 0.09 }, 0.15)
        .from('#hero-cover', { clipPath: 'inset(0 0 100% 0)', duration: 0.95, ease: 'power4.out' }, 0.25)
        .from('.dw-hero-stamp', {
          scale: 2, rotation: -16, opacity: 0, transformOrigin: '50% 50%',
          duration: 0.55, ease: 'back.out(2.4)',
        }, 0.8);

      // — Generic scroll reveals —
      gsap.utils.toArray('.dw-reveal').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 86%' },
          yPercent: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
        });
      });

      // — Release cards: pop up on scroll —
      gsap.from('.rel-grid > *', {
        scrollTrigger: { trigger: '.rel-grid', start: 'top 80%' },
        y: 52, opacity: 0, scale: 0.96, duration: 0.6, stagger: 0.08, ease: 'power3.out',
      });

      // — Sessions: row stagger, with the big date sliding up behind it —
      gsap.from('.sessions > *', {
        scrollTrigger: { trigger: '.sessions', start: 'top 82%' },
        y: 34, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power2.out',
      });
      gsap.from('.vdate', {
        scrollTrigger: { trigger: '.sessions', start: 'top 82%' },
        yPercent: 70, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'power4.out',
      });

      // — Dispatch headline: scale-in punch —
      gsap.from('.dw-dispatch-title', {
        scrollTrigger: { trigger: '.dw-dispatch-title', start: 'top 88%' },
        scale: 0.88, yPercent: 14, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
    });

    // Covers load async via <image-slot>; recompute trigger positions once
    // the page (and its blob images) have fully settled.
    const refresh = () => window.ScrollTrigger && window.ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t0 = setTimeout(refresh, 600);

    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(t0);
      ctx.revert();
    };
  }, []);

  return (
    <React.Fragment>
      <style>{FB_STYLE}</style>
      <NavBar />
      <Masthead
        flag="DW"
        kicker="Records · Noise · And The Space Between"
        title="DEADWAX"
        badgeTop="Est."
        badgeMain="’19"
        badgeBottom="Berlin"
        style={{ border: 'none', borderBottom: '4px solid var(--ink)' }}
      />
      <Hero accent={t.heroAccent} layout={t.heroLayout} />
      <Releases accent={t.heroAccent} />
      <Sessions />
      <TheLabel />
      <Dispatch />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Hero" />
        <TweakRadio label="Accent ink" value={t.heroAccent}
          options={['red', 'yellow']} onChange={(v) => setTweak('heroAccent', v)} />
        <TweakRadio label="Cover side" value={t.heroLayout}
          options={['right', 'left']} onChange={(v) => setTweak('heroLayout', v)} />
        <TweakSection label="Print" />
        <TweakRadio label="Texture" value={t.texture}
          options={['full', 'light', 'off']} onChange={(v) => setTweak('texture', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}
