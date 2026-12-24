# Bahari Studio

A one-page presentation of Bahari Studio: handmade wood and metal furniture inspired by Swahili
coastal craft. It shows the idea, the creative process, the pieces next to their sketches, a gallery
of photos, the plans and how the studio works. For fun you can turn on your camera and scroll with
your hand: a closed fist goes down, a raised index finger goes up.

Built with Next.js, React, Tailwind CSS and Motion.

## Start it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
git clone <address of this repository>
cd Bahari-studio
npm install
npm run dev
```

Then open http://localhost:3000. The page works without any setting. The first start needs the
internet, because the fonts are downloaded.

## Turn on ordering

The page has no order buttons until it knows where orders go. Copy `.env.example` to `.env.local`
and write a WhatsApp number, an email address, or both into one setting:

```
NEXT_PUBLIC_CONTACT=+254 700 000 000, name@example.com
```

Then every piece and the end of the page get buttons that open WhatsApp or the visitor's email
program with a first message. When you change the setting, build the page again.

## Where to change what

| What                                    | Where                                       |
| --------------------------------------- | ------------------------------------------- |
| Pieces, sizes, texts, gallery           | `app/myUI/pieces.ts`                        |
| The moving wall of pictures             | `app/myUI/sections/ParralaxImageEffect.tsx` |
| Pictures                                | `public/assets/`                            |
| Order of the sections                   | `app/myUI/Feature.tsx`                      |
| Menu                                    | `components/menu.tsx`                       |
| Title, browser icon, picture for links  | `app/`                                      |

A gallery photo with `confirmed: false` is not shown. Set it to `true` when it is your own work.

## The camera

Nothing is loaded and the browser asks for nothing until a visitor presses "Hand gestures". Then the
page loads [MediaPipe Hands](https://www.npmjs.com/package/@mediapipe/hands) from jsdelivr.net and
looks for the hand on the visitor's own device. No picture is recorded or sent. Browsers allow the
camera only on `localhost` and on addresses with `https`.

## Check your changes

```sh
npm run lint
npx playwright install chromium   # only the first time
npm test
```

The tests build the page twice, with and without a contact for orders, and use it in a real browser
on a computer and on a phone screen.

## Put it online

Any host for Next.js works. On Vercel, import the repository and add `NEXT_PUBLIC_CONTACT` under
Settings > Environment Variables. Elsewhere run `npm run build` and `npm start`, and fill in
`NEXT_PUBLIC_SITE_URL` too, so that shared links show their picture.
