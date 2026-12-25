# Punitkumar Tewani: portfolio

Next.js, TypeScript and Tailwind CSS. Needs Node.js 20.9 or newer.

## Run it

```bash
npm start
```

Installs packages the first time, then opens on http://localhost:3000. Edits show up immediately.

## Change the content

Everything is in `src/data`, one file per section:

| File | What it controls |
| --- | --- |
| `site.ts` | Name, email, phone, links, photo, colours, and which sections show and in what order |
| `hero.ts` | First screen: intro and roles |
| `connections.ts` | The plug-in panel: which technology connects to which job or project |
| `skills.ts` | Skill groups (these are also the globe) and tools |
| `about.ts` | Bio, numbers, education, interests |
| `experience.ts` | Jobs |
| `performance.ts` | The "17 seconds to 1 second" demo under the jobs |
| `projects.ts` | Projects, with optional GitHub and demo links |
| `contact.ts` | Contact section text |

- **Colours:** change the three values in `colors` in `site.ts`. The whole site is built from them.
- **Photo:** put a square image in `public/`, then set `photo: "/photo.jpg"` in `site.ts`. It appears in the centre
  of the globe.
- **Connections:** edit `connections.ts`. Each line is a technology and the ids of the jobs and projects where you used
  it. The globe follows it too; skills that are not in that file are looked up in your job and project text.
- **Resume:** replace `public/resume.pdf`.
- **Hide a section:** set `show: false` in `site.ts`.

## Deploy to Vercel

```bash
npm run deploy
```

This checks the build, logs you in to Vercel if needed, and publishes. The first time, Vercel asks a few
setup questions. Accept the defaults, but choose the project name with care because it becomes your address
(`<name>.vercel.app`). Run the same command after each edit to update the site.

**Or deploy from GitHub:** push this folder to a repository, choose it at https://vercel.com/new, and click
Deploy. Every later push then deploys automatically.

## Contact form (optional setup)

By default the form opens the visitor's mail app with the message filled in. To have messages sent straight to
your inbox:

1. Create a free account at https://resend.com **using the same email as in `site.ts`**, and create an API key.
2. In Vercel, open your project's Settings, then Environment Variables, and add `RESEND_API_KEY`.
3. Run `npm run deploy` again.

To test locally, copy `.env.example` to `.env.local` and add the key there.

## Windows and WSL

`node_modules` is specific to the system that installed it. If you switch between Windows and WSL, delete
`node_modules` and run `npm start` again.
