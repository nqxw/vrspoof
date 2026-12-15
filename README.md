# VRSpoof 1.3.0

Author: **sy**

Fade-accurate device spoof for Endcord Mobile (Vendetta/Bunny/Revenge compatible).

## Profiles (from fade spoofer)

| key | shows as |
|-----|----------|
| vr / quest / quest2 / quest3 | Discord VR (os=android, browser=Discord VR) |
| mobile / android / phone | Android |
| ios / iphone / ipad | iOS |
| desktop / windows / macos / linux | Desktop client |
| web / browser | Discord Web |
| console / xbox / playstation / ps | Embedded console |

VR headset icon only appears when `os=android` + `browser=Discord VR` — forced on all VR keys.

## Install

Repo root must contain:

- `index.js`
- `manifest.json`

```
https://raw.githubusercontent.com/nqxw/vrspoof/main/
```

Remove old install → reinstall → enable → pick profile → **full restart**.

## Enable fix

No `import` statements. Endcord evals plugin code as a function body; ESM imports caused the toggle to snap off.
