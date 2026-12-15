# VRSpoof

Spoof Discord device identity (IDENTIFY / X-Super-Properties / UA / build / capabilities) on **Endcord Mobile**, Vendetta, Bunny, Revenge, and Endcord PC.

## Fix for “Install failed / Failed to fetch JS”

Endcord was pointed at:

```
https://raw.githubusercontent.com/nqxw/vrspoof/main/
```

That repo returned **404** — no `manifest.json` or `index.js` on `main`. Raw URLs work on Endcord **only when those two files exist at the branch root**.

### Push these files to the repo root

```
github.com/nqxw/vrspoof
├── index.js          ← required
├── manifest.json     ← required
├── README.md
└── endcord-pc/vrspoof/index.ts   (desktop only)
```

```bash
git clone https://github.com/nqxw/vrspoof.git   # or create the repo first
cd vrspoof
# copy index.js + manifest.json from this zip to the repo ROOT
git add index.js manifest.json README.md
git commit -m "vrspoof 1.1.1"
git push origin main
```

Then install in Endcord:

```
https://raw.githubusercontent.com/nqxw/vrspoof/main/
```

Trailing slash is fine. Client fetches:

- `.../main/manifest.json`
- `.../main/index.js` (from `"main": "index.js"`)

Verify in a browser before installing:

- https://raw.githubusercontent.com/nqxw/vrspoof/main/manifest.json  
- https://raw.githubusercontent.com/nqxw/vrspoof/main/index.js  

Both must return JSON / JS, not 404 HTML.

## Profiles

| Key | Spoofs as |
|-----|-----------|
| chrome156 | Chrome 156 Windows (default) |
| chrome157 | Chrome 157 Windows |
| discord_client | Official Discord desktop Electron |
| ios | Discord iOS |
| android | Discord Android |
| web | Chrome web |

Change profile in plugin settings, then **fully restart** Discord so the next IDENTIFY is clean.

## Desktop (Endcord PC / Vencord)

Copy `endcord-pc/vrspoof/` → `src/userplugins/vrspoof/`, rebuild, enable.

## What it patches (mobile)

- SuperProperties / getSuperPropertiesBase64  
- HTTP client headers (`X-Super-Properties`, `User-Agent`, locale)  
- Gateway identify hooks when present  
- `JSON.stringify` fallback for `op: 2` IDENTIFY  

## Version

1.1.1 — root layout for raw install, Settings UI, storage defaults, real `uuid()`, dual export, hash aligned to `index.js`.
