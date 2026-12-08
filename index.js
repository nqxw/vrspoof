/*
 * VRSpoof — Endcord Mobile / Vendetta / Revenge / Bunny
 * Spoofs IDENTIFY properties, X-Super-Properties, User-Agent, build.
 */

import { findByProps, findByStoreName } from "@vendetta/metro";
import { instead, after, before } from "@vendetta/patcher";
import { storage } from "@vendetta/plugin";
import { logger } from "@vendetta";

const log = (...a) => logger.log("[VRSpoof]", ...a);

const PROFILES = {
    chrome156: {
        name: "Chrome 156 (Windows)",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "156.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    chrome157: {
        name: "Chrome 157 (Windows)",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36",
        browser_version: "157.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    discord_client: {
        name: "Discord Desktop Client",
        os: "Windows",
        browser: "Discord Client",
        device: "",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9212 Chrome/134.0.6998.205 Electron/35.3.0 Safari/537.36",
        browser_version: "1.0.9212",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    ios: {
        name: "Discord iOS",
        os: "iOS",
        browser: "Discord iOS",
        device: "iPhone",
        browser_user_agent: "Discord-iOS/302.0 (iPhone; iOS 18.1; Scale/3.00)",
        browser_version: "302.0",
        os_version: "18.1",
        client_build_number: 676376,
        capabilities: 16381,
    },
    android: {
        name: "Discord Android",
        os: "Android",
        browser: "Discord Android",
        device: "Android",
        browser_user_agent: "Discord-Android/302000",
        browser_version: "302.0",
        os_version: "14",
        client_build_number: 676376,
        capabilities: 16381,
    },
    web: {
        name: "Chrome Web",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "156.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
};

if (!storage.profile) storage.profile = "chrome156";
if (storage.buildNumber === undefined) storage.buildNumber = 0;
if (storage.capabilities === undefined) storage.capabilities = 0;
if (!storage.locale) storage.locale = "en-US";
if (storage.forceHasClientModsFalse === undefined) storage.forceHasClientModsFalse = true;
if (storage.rotateLaunchIds === undefined) storage.rotateLaunchIds = true;

function uuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

function uuidMasked() {
    const bytes = new Array(16).fill(0).map(() => (Math.random() * 256) | 0);
    const clear = [0, 128, 16, 16, 8, 16, 8, 0, 32, 129, 0, 64, 1, 0, 8, 0];
    for (let i = 0; i < 16; i++) bytes[i] &= ~clear[i] & 0xff;
    const hex = bytes.map(b => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function encodeSuper(props) {
    const json = JSON.stringify(props);
    try {
        return btoa(unescape(encodeURIComponent(json)));
    } catch {
        return btoa(json);
    }
}

function activeProfile() {
    return PROFILES[storage.profile] || PROFILES.chrome156;
}

function buildProperties() {
    const p = activeProfile();
    const build =
        storage.buildNumber && storage.buildNumber > 0
            ? Number(storage.buildNumber)
            : p.client_build_number;
    const props = {
        os: p.os,
        browser: p.browser,
        device: p.device,
        system_locale: storage.locale || "en-US",
        browser_user_agent: p.browser_user_agent,
        browser_version: p.browser_version,
        os_version: p.os_version,
        referrer: "",
        referring_domain: "",
        referrer_current: "",
        referring_domain_current: "",
        release_channel: "stable",
        client_build_number: build,
        client_event_source: null,
        has_client_mods: storage.forceHasClientModsFalse ? false : undefined,
        client_launch_id: storage.rotateLaunchIds ? uuid() : undefined,
        launch_signature: storage.rotateLaunchIds ? uuidMasked() : undefined,
        client_app_state: "focused",
    };
    for (const k of Object.keys(props)) {
        if (props[k] === undefined) delete props[k];
    }
    return props;
}

function getCapabilities() {
    const p = activeProfile();
    return storage.capabilities && storage.capabilities > 0
        ? Number(storage.capabilities)
        : p.capabilities;
}

const unpatches = [];

export default {
    onLoad() {
        const p = activeProfile();
        log(`loaded profile=${p.name} build=${storage.buildNumber || p.client_build_number}`);

        // Patch common super-properties helpers
        try {
            const SuperProps = findByProps("getSuperProperties", "getSuperPropertiesBase64");
            if (SuperProps) {
                if (typeof SuperProps.getSuperProperties === "function") {
                    unpatches.push(
                        instead("getSuperProperties", SuperProps, () => buildProperties())
                    );
                }
                if (typeof SuperProps.getSuperPropertiesBase64 === "function") {
                    unpatches.push(
                        instead("getSuperPropertiesBase64", SuperProps, () =>
                            encodeSuper(buildProperties())
                        )
                    );
                }
                log("patched SuperProperties module");
            }
        } catch (e) {
            log("SuperProperties patch skip", String(e));
        }

        // Patch native module / info that feeds IDENTIFY
        try {
            const Native = findByProps("getConstants") || findByProps("UserAgent");
            // best-effort; mobile clients vary
        } catch (_) {}

        // Intercept outbound gateway / HTTP that carry properties
        try {
            const Http = findByProps("get", "post", "put", "patch", "del");
            if (Http && typeof Http.get === "function") {
                const injectHeaders = args => {
                    try {
                        const opts = args[1] || (args[1] = {});
                        const headers = opts.headers || (opts.headers = {});
                        headers["X-Super-Properties"] = encodeSuper(buildProperties());
                        headers["User-Agent"] = activeProfile().browser_user_agent;
                        headers["X-Discord-Locale"] = storage.locale || "en-US";
                    } catch (_) {}
                    return args;
                };
                for (const m of ["get", "post", "put", "patch", "del", "request"]) {
                    if (typeof Http[m] === "function") {
                        unpatches.push(before(m, Http, injectHeaders));
                    }
                }
                log("patched HTTP client headers");
            }
        } catch (e) {
            log("HTTP patch skip", String(e));
        }

        // Gateway identify path (when present as a module)
        try {
            const Gateway = findByProps("identify", "connect") || findByProps("_doIdentify");
            if (Gateway) {
                if (typeof Gateway.identify === "function") {
                    unpatches.push(
                        before("identify", Gateway, args => {
                            try {
                                const d = args[0] || (args[0] = {});
                                d.properties = { ...(d.properties || {}), ...buildProperties() };
                                d.capabilities = getCapabilities();
                            } catch (_) {}
                            return args;
                        })
                    );
                    log("patched Gateway.identify");
                }
            }
        } catch (e) {
            log("Gateway patch skip", String(e));
        }

        // Last resort: wrap JSON.stringify for IDENTIFY-shaped objects
        try {
            const orig = JSON.stringify;
            JSON.stringify = function (value, ...rest) {
                try {
                    if (
                        value &&
                        typeof value === "object" &&
                        (value.op === 2 || value.op === "2") &&
                        value.d &&
                        typeof value.d === "object"
                    ) {
                        value = {
                            ...value,
                            d: {
                                ...value.d,
                                properties: {
                                    ...(value.d.properties || {}),
                                    ...buildProperties(),
                                },
                                capabilities: getCapabilities(),
                            },
                        };
                    }
                } catch (_) {}
                return orig.call(this, value, ...rest);
            };
            unpatches.push(() => {
                JSON.stringify = orig;
            });
            log("wrapped JSON.stringify for IDENTIFY");
        } catch (e) {
            log("JSON.stringify wrap skip", String(e));
        }
    },

    onUnload() {
        for (const u of unpatches) {
            try {
                u();
            } catch (_) {}
        }
        unpatches.length = 0;
        log("unloaded");
    },

    settings: {
        // minimal storage-backed settings surface for mobile plugin UI consumers
        get profile() {
            return storage.profile;
        },
        set profile(v) {
            storage.profile = v;
        },
        get buildNumber() {
            return storage.buildNumber;
        },
        set buildNumber(v) {
            storage.buildNumber = Number(v) || 0;
        },
        get capabilities() {
            return storage.capabilities;
        },
        set capabilities(v) {
            storage.capabilities = Number(v) || 0;
        },
        get locale() {
            return storage.locale;
        },
        set locale(v) {
            storage.locale = String(v || "en-US");
        },
    },
};
