# E.D.I.T.H. — fork de OpenUltron

E.D.I.T.H. (Even Dead, I'm The Hero) es el asistente personal de Sergio, construido
sobre OpenUltron (github.com/codeWithNitish01/OpenUltron), que a su vez está
construido sobre OpenJarvis de Stanford. Código abierto Apache 2.0; ver LICENSE y
NOTICE para los créditos originales, que se conservan.

## Qué cambió respecto a Ultron

- Personalidad y prompt de E.D.I.T.H.: elegante, segura, sarcástica, leal;
  le dice "jefe" a Sergio y responde siempre en español mexicano.
- Palabra de activación "E.D.I.T.H." en vez de "Ultron".
- Voz femenina es-MX limpia, sin el efecto metálico grave de Ultron.
- Escucha en español por defecto; comandos de parada en español
  ("para", "espera", "cancela", "silencio").
- Arranque con `Start EDITH.cmd`.

## Qué no cambió (todavía)

- El paquete interno sigue llamándose `ultron` y las variables de entorno
  siguen siendo `ULTRON_*`: renombrarlos rompería imports y configuración
  sin cambiar nada que Sergio vea.
- La interfaz HUD y la app de Android aún dicen Ultron en varias pantallas;
  se renombran por partes.
- Pilot, Gmail y Telegram quedan apagados hasta que Sergio los pida.

## Seguridad

Todo escucha solo en 127.0.0.1. Cerebro gratis (NVIDIA/OpenRouter/Gemini)
u Ollama local. Nada de llaves pagadas. Las acciones riesgosas piden
confirmación explícita.
