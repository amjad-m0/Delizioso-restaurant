# Delizioso

A responsive restaurant website built with Angular and Tailwind CSS. It is a practice project: a fine-dining site designed without a UI/UX designer, inspired by premium restaurant sites such as [Nobu](https://www.noburestaurants.com/). The restaurant, menu, prices and contact details are made up.

## Screenshots

| Home | Menu |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Menu](docs/screenshots/menu.png) |
| **About** | **Contact** |
| ![About](docs/screenshots/about.png) | ![Contact](docs/screenshots/contact.png) |

On phones the navigation collapses into a menu button:

<img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="260">

## Pages

| Page | What it has |
|---|---|
| Home | Full-screen hero with background video, "Just Opened" location carousel (Splide), story section |
| Menu | Starters, mains and desserts with photo, description and price |
| About | The restaurant's story next to a photo |
| Contact | Sample contact details, a Google Maps embed and a contact form |

## Notes on scope

- The contact form is a demo. There is no backend, so it shows a notice and sends nothing.
- Contact details, locations and menu items are placeholders.
- The `*.spec.ts` files are the stubs Angular generates. There are no real tests yet.
- No live deployment yet.

## Tech stack

- Angular 19 (standalone components, routing, server-side rendering with prerendered routes)
- Tailwind CSS 4
- Splide for the carousel

## Run it

```bash
git clone https://github.com/amjad-m0/Delizioso-restaurant.git
cd Delizioso-restaurant
npm install
npm start
```

Open http://localhost:4200. `npm run build` creates a production build in `dist/`.

## Credits

Photos and the hero video come from free stock sites (Pexels, Unsplash, Coverr or Mixkit).
