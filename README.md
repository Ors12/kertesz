# ZöldVonal Kert – fűvágás és sövénynyírás

Kertészeti vállalkozás weboldala: **Bootstrap 5** frontend, **Node.js** backend, saját **JavaScript**.

## Funkciók
- Reszponzív, animált egyoldalas oldal (hero, szolgáltatások, előtte/utána csúszka, GYIK)
- **Árkalkulátor** – a szerver számolja a tájékoztató árat (`POST /api/quote`)
- **Ajánlatkérő űrlap** – szerver oldali ellenőrzés, spam csapda (`POST /api/contact`)
- Szolgáltatások és cégadatok a backendről (`GET /api/services`)

## Szerkezet
```
api/        Node.js végpontok (Vercelen serverless függvények)
lib/        közös logika – árak és cégadatok: lib/data.js
public/     statikus oldal (index.html, css, js)
server.js   helyi fejlesztői szerver
test/       API tesztek
```

## Futtatás helyben
```bash
npm start        # http://localhost:3000
npm test
```
Külső csomag nem kell.

## Árak, elérhetőség módosítása
Mindent a `lib/data.js` fájlban: cégnév, telefon, e-mail, terület, árak, kedvezmények.

## Ajánlatkérések
Az üzenetek jelenleg a Vercel naplóba kerülnek (Project → Logs, `[ÚJ AJÁNLATKÉRÉS]`).
E-mail értesítéshez az `api/contact.js`-be köthető be pl. Resend vagy Nodemailer.

## Deploy
A GitHub repó össze van kötve a Vercellel – minden `main` ágra pusholás automatikusan élesít.
