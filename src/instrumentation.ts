// TZ ist bei Vercel ein reservierter Variablenname und kann nicht über
// vercel.json/Project-Settings gesetzt werden - daher hier zur Laufzeit.
export function register() {
  process.env.TZ = "Europe/Berlin";
}
