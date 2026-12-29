/**
 * E.D.I.T.H. HUD: la interfaz estilo Tony Stark de Sergio.
 * Anillos girando, planos, mapa, tareas, música y onda de voz,
 * en azul eléctrico #0B6BFF y dorado. Solo visual: no bloquea toques.
 */
type Phase = 'idle' | 'listening' | 'thinking' | 'speaking';
import { useEffect, useState } from 'react';
export type HudPanel = 'nexo' | 'hoy' | 'tareas' | 'mapa' | 'musica' | 'sistema';

const BARS = [26, 48, 70, 40, 86, 58, 34, 76, 52, 92, 44, 66, 30, 80, 56, 38, 72, 48, 88, 42, 62, 34, 78, 54, 90, 46, 68, 36, 82, 50, 74, 40, 60, 88, 44, 70, 32, 84, 58, 48];

export function EdithHud({ phase }: { phase: Phase }) {
  // Solo la bola azul: los paneles nacen cerrados y se abren por voz.
  const [open, setOpen] = useState<Set<HudPanel>>(new Set());
  useEffect(() => {
    const on = (e: Event) => {
      const panel = (e as CustomEvent<HudPanel | 'cerrar'>).detail;
      setOpen((prev) => {
        if (panel === 'cerrar') return new Set();
        const next = new Set(prev);
        if (next.has(panel)) next.delete(panel); else next.add(panel);
        return next;
      });
    };
    window.addEventListener('edith-hud', on);
    return () => window.removeEventListener('edith-hud', on);
  }, []);
  const now = new Date();
  const hora = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  return (
    <div className={`ehud ehud-${phase}`} aria-hidden>
      <style>{CSS}</style>
      {open.size > 0 && <div className="ehud-grid" />}
      <div className="ehud-ring ehud-ring-a" />
      <div className="ehud-ring ehud-ring-b" />
      <div className="ehud-ring ehud-ring-c" />
      {open.size > 0 && <div className="ehud-corner ehud-tl" />}
      {open.size > 0 && <div className="ehud-corner ehud-tr" />}
      {open.size > 0 && <div className="ehud-corner ehud-bl" />}
      {open.size > 0 && <div className="ehud-corner ehud-br" />}

      {open.has('nexo') && (<section className="ehud-panel ehud-nexo">
        <h4>NEXO</h4>
        <p>Ilegal Fade · en prueba</p>
        <p>Happy Nails · en prueba</p>
        <p className="ehud-dim">Mañana: cafeterías</p>
      </section>)}

      {open.has('hoy') && (<section className="ehud-panel ehud-hoy">
        <h4>HOY · {hora}</h4>
        <p>Salida a cafeterías</p>
        <p>Meta: 8-10 visitas</p>
        <p className="ehud-dim">1 prueba activada</p>
      </section>)}

      {open.has('tareas') && (<section className="ehud-panel ehud-tareas">
        <h4>TAREAS</h4>
        <p>✓ Instalar E.D.I.T.H.</p>
        <p>○ Salir a vender NEXO</p>
        <p>○ Seguir a Ilegal y Happy</p>
      </section>)}

      {open.has('mapa') && (<section className="ehud-panel ehud-mapa">
        <h4>MAPA · TEPALCATES</h4>
        <svg viewBox="0 0 200 110">
          <g stroke="#2f7bff" strokeWidth="1.4" fill="none" opacity="0.85">
            <path d="M0 78 H200 M0 34 H200 M42 0 V110 M118 0 V110 M168 0 V110" />
            <path d="M0 104 L200 12" stroke="#d4af37" strokeWidth="2.4" />
            <circle cx="118" cy="55" r="16" strokeDasharray="4 4" />
            <circle cx="118" cy="55" r="4" fill="#d4af37" stroke="none" />
            <circle cx="58" cy="78" r="3.4" fill="#7db4ff" stroke="none" />
            <circle cx="168" cy="34" r="3.4" fill="#7db4ff" stroke="none" />
          </g>
        </svg>
        <p className="ehud-dim">Ruta de cafeterías lista</p>
      </section>)}

      {open.has('musica') && (<section className="ehud-panel ehud-musica">
        <h4>MÚSICA</h4>
        <div className="ehud-eq">
          {BARS.slice(0, 18).map((h, i) => (
            <i key={i} style={{ height: `${h * 0.42}px`, animationDelay: `${i * 90}ms` }} />
          ))}
        </div>
        <p className="ehud-dim">Corridos tumbados</p>
      </section>)}

      {open.has('sistema') && (<section className="ehud-panel ehud-sistema">
        <h4>SISTEMA</h4>
        <p>Voz es-MX · lista</p>
        <p>Cerebro Gemini gratis</p>
        <p className="ehud-dim">Pilot apagado</p>
      </section>)}

      <div className="ehud-wave">
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h}px`, animationDelay: `${i * 70}ms` }} className={i % 6 === 0 ? 'gold' : ''} />
        ))}
      </div>
    </div>
  );
}

const CSS = `
.ehud{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;font-family:inherit}
.ehud-grid{position:absolute;inset:0;background:
 linear-gradient(rgba(47,123,255,.07) 1px,transparent 1px),
 linear-gradient(90deg,rgba(47,123,255,.07) 1px,transparent 1px);
 background-size:44px 44px;mask-image:radial-gradient(circle at 50% 42%,#000 30%,transparent 78%)}
.ehud-ring{position:absolute;left:50%;top:40%;border-radius:50%;transform:translate(-50%,-50%)}
.ehud-ring-a{width:min(88vw,520px);aspect-ratio:1;border:2px dashed rgba(11,107,255,.75);animation:ehud-spin 46s linear infinite}
.ehud-ring-b{width:min(78vw,460px);aspect-ratio:1;border:2px dotted rgba(212,175,55,.8);animation:ehud-spin-r 34s linear infinite}
.ehud-ring-c{width:min(98vw,580px);aspect-ratio:1;border:1px solid rgba(125,180,255,.28);animation:ehud-pulse 5s ease-in-out infinite}
.ehud-thinking .ehud-ring-a{animation-duration:7s}
.ehud-thinking .ehud-ring-b{animation-duration:5s}
.ehud-listening .ehud-ring-c{animation-duration:1.6s;border-color:rgba(212,175,55,.65)}
@keyframes ehud-spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes ehud-spin-r{to{transform:translate(-50%,-50%) rotate(-360deg)}}
@keyframes ehud-pulse{0%,100%{opacity:.45}50%{opacity:1}}
.ehud-corner{position:absolute;width:54px;height:54px;border:3px solid rgba(11,107,255,.8)}
.ehud-tl{left:14px;top:96px;border-right:0;border-bottom:0;border-top-left-radius:14px}
.ehud-tr{right:14px;top:96px;border-left:0;border-bottom:0;border-top-right-radius:14px}
.ehud-bl{left:14px;bottom:128px;border-right:0;border-top:0;border-bottom-left-radius:14px}
.ehud-br{right:14px;bottom:128px;border-left:0;border-top:0;border-bottom-right-radius:14px}
.ehud-panel{position:absolute;width:172px;padding:10px 13px;border-radius:16px;color:#e8effc;
 background:rgba(8,16,34,.72);border:1px solid rgba(11,107,255,.65);backdrop-filter:blur(6px);
 animation:ehud-in .9s cubic-bezier(.2,.9,.25,1) both,ehud-float 7s ease-in-out infinite}
.ehud-panel h4{margin:0 0 5px;font-size:12px;letter-spacing:.14em;color:#5ea2ff}
.ehud-panel p{margin:2px 0;font-size:13.5px;line-height:1.35}
.ehud-dim{color:#9db8dd}
.ehud-nexo{left:14px;top:150px}
.ehud-hoy{right:14px;top:150px;border-color:rgba(212,175,55,.75);animation-delay:.12s,1.1s}
.ehud-hoy h4{color:#d4af37}
.ehud-tareas{left:14px;top:52%;animation-delay:.24s,2s}
.ehud-mapa{right:14px;top:47%;border-color:rgba(80,220,180,.6);animation-delay:.36s,.6s}
.ehud-mapa h4{color:#50dcb4}
.ehud-mapa svg{width:100%;height:74px;display:block}
.ehud-musica{right:14px;bottom:150px;border-color:rgba(255,110,180,.6);animation-delay:.48s,1.6s}
.ehud-musica h4{color:#ff6eb4}
.ehud-sistema{left:14px;bottom:150px;animation-delay:.6s,2.6s}
@keyframes ehud-in{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
@keyframes ehud-float{0%,100%{translate:0 0}50%{translate:0 -6px}}
.ehud-eq{display:flex;align-items:flex-end;gap:3px;height:42px;margin:4px 0}
.ehud-eq i{flex:1;background:linear-gradient(#ff6eb4,#0b6bff);border-radius:3px;transform-origin:bottom;animation:ehud-eq 1.1s ease-in-out infinite alternate}
@keyframes ehud-eq{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.ehud-wave{position:absolute;left:50%;bottom:118px;transform:translateX(-50%);display:flex;align-items:center;gap:5px;height:96px;opacity:.92}
.ehud-wave i{width:5px;border-radius:4px;background:#0b6bff;animation:ehud-eq .9s ease-in-out infinite alternate}
.ehud-wave i.gold{background:#d4af37}
.ehud-idle .ehud-wave i{animation-duration:2.4s;opacity:.55}
.ehud-speaking .ehud-wave i,.ehud-listening .ehud-wave i{animation-duration:.55s}
@media (max-width:560px){
 .ehud-panel{width:142px;padding:8px 10px}
 .ehud-panel p{font-size:12px}
 .ehud-tareas,.ehud-musica{display:none}
 .ehud-mapa{top:auto;bottom:252px}
 .ehud-sistema{bottom:252px}
 .ehud-wave{bottom:104px;transform:translateX(-50%) scale(.72)}
}
@media (prefers-reduced-motion:reduce){.ehud *{animation:none!important}}
`;
