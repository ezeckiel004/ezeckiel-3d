# Kantchi Ezéckiel — 3D portfolio

Personal site of Kantchi Ezéckiel, full stack and mobile developer in Cotonou, Bénin.

## Stack

- Next.js (App Router) + TypeScript
- React Three Fiber + drei + three for the 3D hero
- Plain CSS (no UI library)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## The hero

The hero is a real WebGL scene: one distorted icosahedron with a wireframe
shell, plus a small particle field. The shape turns slowly and leans toward
the pointer. It uses no textures and no external assets. Pixel ratio is capped
at 1.7, the point count is low, and the scene stops moving when the user sets
`prefers-reduced-motion: reduce`.

## Content

- Sections: Hero, About, Skills, Projects, Contact.
- Projects show only the name and the role. Details that are not confirmed are
  left out on purpose.
- Contact links: email, GitHub, LinkedIn, portfolio.

## Edit

- Copy and sections: `app/page.tsx`
- Styles: `app/globals.css`
- 3D scene: `components/HeroScene.tsx`
- Nav and hero text: `components/Shell.tsx`
