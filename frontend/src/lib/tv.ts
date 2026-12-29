/**
 * Control de la tele Roku de Sergio por la red de su casa (ECP, puerto 8060).
 * E.D.I.T.H. piensa lo que le piden en lenguaje natural y, cuando decide actuar,
 * deja una etiqueta [TV:accion] en su respuesta; aquí se ejecuta de verdad.
 * La IP se guarda una vez: localStorage 'edith.rokuIp'.
 */
const APPS: Record<string, string> = {
  youtube: '837',
  netflix: '12',
  disney: '291097',
  prime: '13',
  spotify: '22297',
};

export function rokuIp(): string {
  return localStorage.getItem('edith.rokuIp') || '';
}

export function setRokuIp(ip: string) {
  localStorage.setItem('edith.rokuIp', ip.trim());
}

/** Ejecuta las etiquetas [TV:...] de una respuesta y devuelve el texto sin ellas. */
export function runTvTags(text: string): string {
  const tags = [...text.matchAll(/\[TV:([a-zA-Z]+)(?::([a-z]+))?\]/g)];
  const ip = rokuIp();
  if (tags.length && ip) {
    for (const [, action, app] of tags) {
      const path =
        action === 'app' && app && APPS[app]
          ? `/launch/${APPS[app]}`
          : `/keypress/${action}`;
      void fetch(`http://${ip}:8060${path}`, { method: 'POST', mode: 'no-cors' }).catch(
        () => undefined,
      );
    }
  }
  return text.replace(/\[TV:[^\]]*\]/g, '').trim();
}

export const TV_PROMPT =
  'You can control the user\'s Roku TV at home. Understand what he means in natural ' +
  'language, do not wait for exact commands: "ya no quiero ver eso" might mean turn it ' +
  'off or change what is playing, "está muy fuerte" means lower the volume, "pon algo de ' +
  'música" might mean open Spotify or YouTube. If the intention is ambiguous, ask one ' +
  'short natural question first, like "¿Quiere ver otra cosa, jefe, o ya la apago?", and ' +
  'act on his answer. When you decide to act, end your reply with exactly one tag and ' +
  'never say the tag out loud: [TV:PowerOff] [TV:PowerOn] [TV:VolumeUp] [TV:VolumeDown] ' +
  '[TV:VolumeMute] [TV:Play] [TV:Home] [TV:Back] [TV:app:youtube] [TV:app:netflix] ' +
  '[TV:app:disney] [TV:app:prime] [TV:app:spotify]. Confirm naturally in your words, ' +
  'for example "Listo, jefe, tele apagada." If he tells you the TV IP address, remember ' +
  'it in the conversation and confirm it. ';
