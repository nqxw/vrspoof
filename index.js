/*
 * VRSpoof — Vendetta / Bunny / Revenge / Endcord Mobile
 * Spoof IDENTIFY properties, X-Super-Properties, User-Agent, build, capabilities.
 * Install URL must point at a folder that serves BOTH manifest.json and index.js
 * (e.g. https://YOURUSER.github.io/vrspoof/  raw.githubusercontent.com/USER/vrspoof/main/ works when these two files sit at the repo root)
 */

import { findByProps } from "@vendetta/metro";
import { instead, before } from "@vendetta/patcher";
import { storage } from "@vendetta/plugin";
import { logger } from "@vendetta";

const TAG = "[VRSpoof]";
const log = (...a) => {
    try {
        logger.log(TAG, ...a);
    } catch (_) {}
};

const PROFILES = {
    chrome156: {
        label: "Chrome 156 (Windows)",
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
        label: "Chrome 157 (Windows)",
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
        label: "Discord Desktop Client",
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
        label: "Discord iOS",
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
        label: "Discord Android",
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
        label: "Chrome Web",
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

function ensureStorage() {
    if (typeof storage.profile !== "string" || !PROFILES[storage.profile]) {
        storage.profile = "chrome156";
    }
    if (typeof storage.buildNumber !== "number") storage.buildNumber = 0;
    if (typeof storage.capabilities !== "number") storage.capabilities = 0;
    if (typeof storage.locale !== "string" || !storage.locale) storage.locale = "en-US";
    if (typeof storage.forceHasClientModsFalse !== "boolean") {
        storage.forceHasClientModsFalse = true;
    }
    if (typeof storage.rotateLaunchIds !== "boolean") storage.rotateLaunchIds = true;
}

function uuid() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        try {
            return crypto.randomUUID();
        } catch (_) {}
    }
    const b = new Array(16).fill(0).map(() => (Math.random() * 256) | 0);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = b.map(x => x.toString(16).padStart(2, "0")).join("");
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function uuidMasked() {
    const bytes = new Array(16).fill(0).map(() => (Math.random() * 256) | 0);
    const clear = [0, 128, 16, 16, 8, 16, 8, 0, 32, 129, 0, 64, 1, 0, 8, 0];
    for (let i = 0; i < 16; i++) bytes[i] &= ~clear[i] & 0xff;
    const hex = bytes.map(x => x.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function encodeSuper(props) {
    const json = JSON.stringify(props);
    try {
        return btoa(unescape(encodeURIComponent(json)));
    } catch {
        try {
            return btoa(json);
        } catch {
            return "";
        }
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
        device: p.device || "",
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
        client_app_state: "focused",
    };

    if (storage.forceHasClientModsFalse) {
        props.has_client_mods = false;
    }
    if (storage.rotateLaunchIds) {
        props.client_launch_id = uuid();
        props.launch_signature = uuidMasked();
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

function safeUnpatch(fn) {
    if (typeof fn === "function") unpatches.push(fn);
}


function Settings() {
    const React = require("@vendetta/metro").common?.React
        || require("@vendetta/metro").findByProps?.("useState")
        || global.React;
    if (!React) return null;

    try {
        const Forms = require("@vendetta/metro").findByProps("FormSection", "FormRow", "FormInput", "FormDivider");
        const { FormSection, FormRow, FormInput, FormDivider, FormRadio } = Forms || {};
        if (!FormSection) return null;

        const [profile, setProfile] = React.useState(storage.profile || "chrome156");
        const [build, setBuild] = React.useState(String(storage.buildNumber || 0));
        const [caps, setCaps] = React.useState(String(storage.capabilities || 0));
        const [locale, setLocale] = React.useState(storage.locale || "en-US");

        const applyProfile = (key) => {
            storage.profile = key;
            setProfile(key);
        };

        return React.createElement(
            FormSection,
            { title: "VRSpoof" },
            React.createElement(FormRow, {
                label: "Profile",
                subLabel: (PROFILES[profile] || PROFILES.chrome156).label,
            }),
            ...Object.keys(PROFILES).map((key) =>
                React.createElement(FormRow, {
                    key,
                    label: PROFILES[key].label,
                    onPress: () => applyProfile(key),
                    trailing: profile === key ? "✓" : undefined,
                })
            ),
            FormDivider && React.createElement(FormDivider, null),
            FormInput &&
                React.createElement(FormInput, {
                    title: "Build number (0 = profile default)",
                    value: build,
                    onChange: (v) => {
                        setBuild(v);
                        storage.buildNumber = Number(v) || 0;
                    },
                    placeholder: "676376",
                }),
            FormInput &&
                React.createElement(FormInput, {
                    title: "Capabilities (0 = default 16381)",
                    value: caps,
                    onChange: (v) => {
                        setCaps(v);
                        storage.capabilities = Number(v) || 0;
                    },
                    placeholder: "16381",
                }),
            FormInput &&
                React.createElement(FormInput, {
                    title: "Locale",
                    value: locale,
                    onChange: (v) => {
                        setLocale(v);
                        storage.locale = v || "en-US";
                    },
                    placeholder: "en-US",
                }),
            React.createElement(FormRow, {
                label: "Restart Discord after changing profile/build",
                subLabel: "IDENTIFY only runs at connect",
            })
        );
    } catch (e) {
        return null;
    }
}

export default {
    onLoad() {
        ensureStorage();
        const p = activeProfile();
        log(
            `loaded profile=${p.label} build=${storage.buildNumber || p.client_build_number} caps=${getCapabilities()}`
        );

        try {
            const SuperProps = findByProps("getSuperProperties", "getSuperPropertiesBase64");
            if (SuperProps) {
                if (typeof SuperProps.getSuperProperties === "function") {
                    safeUnpatch(instead("getSuperProperties", SuperProps, () => buildProperties()));
                }
                if (typeof SuperProps.getSuperPropertiesBase64 === "function") {
                    safeUnpatch(
                        instead("getSuperPropertiesBase64", SuperProps, () =>
                            encodeSuper(buildProperties())
                        )
                    );
                }
                log("SuperProperties patched");
            }
        } catch (e) {
            log("SuperProperties skip", String(e));
        }

        try {
            const Http = findByProps("get", "post", "put", "patch", "del");
            if (Http) {
                const inject = args => {
                    if (!args || !args.length) return args;
                    const opts = args[1] || {};
                    const headers = { ...(opts.headers || {}) };
                    headers["X-Super-Properties"] = encodeSuper(buildProperties());
                    headers["User-Agent"] = activeProfile().browser_user_agent;
                    headers["X-Discord-Locale"] = storage.locale || "en-US";
                    args[1] = { ...opts, headers };
                    return args;
                };
                for (const m of ["get", "post", "put", "patch", "del"]) {
                    if (typeof Http[m] === "function") {
                        safeUnpatch(
                            before(m, Http, args => {
                                inject(args);
                            })
                        );
                    }
                }
                log("HTTP headers patched");
            }
        } catch (e) {
            log("HTTP skip", String(e));
        }

        try {
            const Gateway =
                findByProps("identify", "connect") ||
                findByProps("sendIdentify") ||
                findByProps("doIdentify");
            if (Gateway) {
                for (const key of ["identify", "sendIdentify", "doIdentify", "_doIdentify"]) {
                    if (typeof Gateway[key] === "function") {
                        safeUnpatch(
                            before(key, Gateway, args => {
                                try {
                                    const payload = args[0];
                                    if (payload && typeof payload === "object") {
                                        if (payload.properties) {
                                            Object.assign(payload.properties, buildProperties());
                                        } else if (payload.d && typeof payload.d === "object") {
                                            payload.d.properties = {
                                                ...(payload.d.properties || {}),
                                                ...buildProperties(),
                                            };
                                            payload.d.capabilities = getCapabilities();
                                        } else {
                                            args[0] = {
                                                ...payload,
                                                properties: {
                                                    ...(payload.properties || {}),
                                                    ...buildProperties(),
                                                },
                                                capabilities: getCapabilities(),
                                            };
                                        }
                                    }
                                } catch (_) {}
                                return args;
                            })
                        );
                        log("Gateway." + key + " patched");
                    }
                }
            }
        } catch (e) {
            log("Gateway skip", String(e));
        }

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
            safeUnpatch(() => {
                JSON.stringify = orig;
            });
            log("JSON.stringify IDENTIFY wrap active");
        } catch (e) {
            log("JSON.stringify skip", String(e));
        }
    },

    settings: Settings,

    onUnload() {
        for (const u of unpatches) {
            try {
                u();
            } catch (_) {}
        }
        unpatches.length = 0;
        log("unloaded");
    },
};


// dual export for older Vendetta / some Revenge loaders
try { module.exports = exports.default || module.exports; } catch (_) {}
