/**
 * VRSpoof 1.3.0 — Endcord Mobile / Vendetta / Bunny / Revenge
 * Device spoof from fade spoofer presets (desktop, mobile, ios, vr, console, …).
 *
 * No ESM imports. Endcord evals plugins as:
 *   (bunny, definePlugin) => { <code> ; return plugin?.default ?? plugin }
 */

var __vd = null;
try {
    if (typeof bunny !== "undefined" && bunny) __vd = bunny;
} catch (_) {}
try {
    if (!__vd && typeof vendetta !== "undefined" && vendetta) __vd = vendetta;
} catch (_) {}
try {
    if (!__vd) {
        var g = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : null;
        if (g) __vd = g.bunny || g.vendetta || null;
    }
} catch (_) {}
if (!__vd) __vd = {};

var metro = __vd.metro || {};
var patcher = __vd.patcher || {};
var storage = (__vd.plugin && __vd.plugin.storage) || {};
var logger = __vd.logger || { log: function () {} };

var findByProps = metro.findByProps || function () {
    return null;
};
var instead = patcher.instead || function () {
    return function () {};
};
var before = patcher.before || function () {
    return function () {};
};

var TAG = "[VRSpoof]";
function log() {
    try {
        var a = Array.prototype.slice.call(arguments);
        a.unshift(TAG);
        logger.log.apply(logger, a);
    } catch (_) {}
}

// Mirrors fade cogs/spoofer PLATFORM_PRESETS (+ VR force os=android browser=Discord VR)
var PLATFORM_PRESETS = {
    desktop: {
        os: "Windows",
        browser: "Discord Client",
        device: "",
        label: "Windows Desktop",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "10.0.22631",
        client_build_number: 630444,
        release_channel: "stable",
    },
    windows: {
        os: "Windows",
        browser: "Discord Client",
        device: "",
        label: "Windows Desktop",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "10.0.22631",
        client_build_number: 630444,
        release_channel: "stable",
    },
    macos: {
        os: "Mac OS X",
        browser: "Discord Client",
        device: "",
        label: "macOS Desktop",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "14.5.0",
        client_build_number: 630444,
        release_channel: "stable",
    },
    linux: {
        os: "Linux",
        browser: "Discord Client",
        device: "",
        label: "Linux Desktop",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "6.8.0",
        client_build_number: 630444,
        release_channel: "stable",
    },
    web: {
        os: "Windows",
        browser: "Discord Web",
        device: "",
        label: "Web",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "155.0.0.0",
        os_version: "10",
        client_build_number: 630444,
        release_channel: "stable",
    },
    browser: {
        os: "Windows",
        browser: "Discord Web",
        device: "",
        label: "Web",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "155.0.0.0",
        os_version: "10",
        client_build_number: 630444,
        release_channel: "stable",
    },
    mobile: {
        os: "Android",
        browser: "Discord Android",
        device: "Pixel 8",
        label: "Android",
        system_locale: "en-US",
        browser_user_agent: "Discord-Android/349.9;ROM:14;Device:Pixel 8",
        browser_version: "349.9",
        os_version: "14",
        client_build_number: 349009,
        release_channel: "stable",
    },
    android: {
        os: "Android",
        browser: "Discord Android",
        device: "Pixel 8",
        label: "Android",
        system_locale: "en-US",
        browser_user_agent: "Discord-Android/349.9;ROM:14;Device:Pixel 8",
        browser_version: "349.9",
        os_version: "14",
        client_build_number: 349009,
        release_channel: "stable",
    },
    phone: {
        os: "Android",
        browser: "Discord Android",
        device: "Pixel 8",
        label: "Phone",
        system_locale: "en-US",
        browser_user_agent: "Discord-Android/349.9;ROM:14;Device:Pixel 8",
        browser_version: "349.9",
        os_version: "14",
        client_build_number: 349009,
        release_channel: "stable",
    },
    ios: {
        os: "iOS",
        browser: "Discord iOS",
        device: "iPhone16,2",
        label: "iOS",
        system_locale: "en-US",
        browser_user_agent: "Discord/349.0 CFNetwork/1490 Darwin/23.6.0",
        browser_version: "349.0",
        os_version: "18.0",
        client_build_number: 349000,
        release_channel: "stable",
    },
    iphone: {
        os: "iOS",
        browser: "Discord iOS",
        device: "iPhone16,2",
        label: "iPhone",
        system_locale: "en-US",
        browser_user_agent: "Discord/349.0 CFNetwork/1490 Darwin/23.6.0",
        browser_version: "349.0",
        os_version: "18.0",
        client_build_number: 349000,
        release_channel: "stable",
    },
    ipad: {
        os: "iOS",
        browser: "Discord iOS",
        device: "iPad13,4",
        label: "iPad",
        system_locale: "en-US",
        browser_user_agent: "Discord/349.0 CFNetwork/1490 Darwin/23.6.0",
        browser_version: "349.0",
        os_version: "18.0",
        client_build_number: 349000,
        release_channel: "stable",
    },
    vr: {
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        label: "Discord VR",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest: {
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        label: "Meta Quest",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest2: {
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 2",
        label: "Meta Quest 2",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 2)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest3: {
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        label: "Meta Quest 3",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    xbox: {
        os: "Console",
        browser: "Discord Embedded",
        device: "Xbox Series X",
        label: "Xbox",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Safari/537.36 Edge/13.10586",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
    playstation: {
        os: "Console",
        browser: "Discord Embedded",
        device: "PlayStation 5",
        label: "PlayStation",
        system_locale: "en-US",
        browser_user_agent: "Mozilla/5.0 (PlayStation 5 3.11) AppleWebKit/605.1.15 (KHTML, like Gecko)",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
    ps: {
        os: "Console",
        browser: "Discord Embedded",
        device: "PlayStation 5",
        label: "PlayStation",
        system_locale: "en-US",
        browser_user_agent: "Mozilla/5.0 (PlayStation 5 3.11) AppleWebKit/605.1.15 (KHTML, like Gecko)",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
    console: {
        os: "Console",
        browser: "Discord Embedded",
        device: "Xbox Series X",
        label: "Console",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Safari/537.36 Edge/13.10586",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
};

// Discord only shows VR headset when os=android + browser=Discord VR
["vr", "quest", "quest2", "quest3"].forEach(function (k) {
    if (PLATFORM_PRESETS[k]) {
        PLATFORM_PRESETS[k].os = "android";
        PLATFORM_PRESETS[k].browser = "Discord VR";
        if (!PLATFORM_PRESETS[k].device) PLATFORM_PRESETS[k].device = "Oculus Quest 3";
    }
});

var ALIASES = {
    pc: "desktop",
    win: "desktop",
    mac: "macos",
    chrome: "web",
    phone: "mobile",
    iphone: "ios",
    q3: "quest3",
    q2: "quest2",
    ps5: "playstation",
    ps4: "playstation",
};

function ensureStorage() {
    if (typeof storage.profile !== "string") storage.profile = "vr";
    var key = String(storage.profile || "vr").toLowerCase();
    key = ALIASES[key] || key;
    if (!PLATFORM_PRESETS[key]) key = "vr";
    storage.profile = key;
    if (typeof storage.buildNumber !== "number") storage.buildNumber = 0;
    if (typeof storage.capabilities !== "number") storage.capabilities = 0;
    if (typeof storage.locale !== "string" || !storage.locale) storage.locale = "en-US";
    if (typeof storage.forceHasClientModsFalse !== "boolean") storage.forceHasClientModsFalse = true;
    if (typeof storage.rotateLaunchIds !== "boolean") storage.rotateLaunchIds = true;
}

function uuid() {
    try {
        if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    } catch (_) {}
    var b = [];
    for (var i = 0; i < 16; i++) b.push((Math.random() * 256) | 0);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    var h = b
        .map(function (x) {
            return x.toString(16).padStart(2, "0");
        })
        .join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
}

function uuidMasked() {
    var bytes = [];
    for (var i = 0; i < 16; i++) bytes.push((Math.random() * 256) | 0);
    var clear = [0, 128, 16, 16, 8, 16, 8, 0, 32, 129, 0, 64, 1, 0, 8, 0];
    for (var j = 0; j < 16; j++) bytes[j] &= ~clear[j] & 0xff;
    var hex = bytes
        .map(function (x) {
            return x.toString(16).padStart(2, "0");
        })
        .join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
}

function encodeSuper(props) {
    var json = JSON.stringify(props);
    try {
        return btoa(unescape(encodeURIComponent(json)));
    } catch (_) {
        try {
            return btoa(json);
        } catch (__) {
            return "";
        }
    }
}

function resolveKey(key) {
    key = String(key || storage.profile || "vr")
        .toLowerCase()
        .trim();
    key = ALIASES[key] || key;
    if (!PLATFORM_PRESETS[key]) key = "vr";
    return key;
}

function activePreset() {
    return PLATFORM_PRESETS[resolveKey(storage.profile)] || PLATFORM_PRESETS.vr;
}

// Matches fade _full_props
function buildProperties() {
    var p = activePreset();
    var build =
        storage.buildNumber && storage.buildNumber > 0
            ? Number(storage.buildNumber)
            : p.client_build_number;

    var props = {
        os: p.os,
        browser: p.browser,
        device: p.device || "",
        system_locale: storage.locale || p.system_locale || "en-US",
        browser_user_agent: p.browser_user_agent || "",
        browser_version: p.browser_version || "",
        os_version: p.os_version || "",
        referrer: "",
        referring_domain: "",
        referrer_current: "",
        referring_domain_current: "",
        release_channel: p.release_channel || "stable",
        client_build_number: build,
        client_event_source: null,
        client_app_state: "focused",
        has_client_mods: storage.forceHasClientModsFalse !== false ? false : undefined,
    };

    if (storage.rotateLaunchIds) {
        props.client_launch_id = uuid();
        props.launch_signature = uuidMasked();
    }

    // strip undefined
    Object.keys(props).forEach(function (k) {
        if (props[k] === undefined) delete props[k];
    });
    return props;
}

function getCapabilities() {
    if (storage.capabilities && storage.capabilities > 0) return Number(storage.capabilities);
    // desktop-like clients often use 16381; leave mobile/vr without force unless set
    var k = resolveKey(storage.profile);
    if (k === "desktop" || k === "windows" || k === "macos" || k === "linux" || k === "web" || k === "browser") {
        return 16381;
    }
    return 0;
}

var unpatches = [];
function safeUnpatch(fn) {
    if (typeof fn === "function") unpatches.push(fn);
}

function injectIdentifyPayload(data) {
    if (!data || typeof data !== "object") return data;
    if (data.op !== 2 && data.op !== "2") return data;
    var props = buildProperties();
    var d = Object.assign({}, data.d || {});
    d.properties = Object.assign({}, props);
    d.client_properties = Object.assign({}, props);
    var caps = getCapabilities();
    if (caps > 0) d.capabilities = caps;
    return Object.assign({}, data, { d: d });
}

function Settings() {
    try {
        var React = metro.common && metro.common.React;
        if (!React) return null;
        var Forms = findByProps("FormSection", "FormRow", "FormInput", "FormDivider") || {};
        var FormSection = Forms.FormSection;
        var FormRow = Forms.FormRow;
        var FormInput = Forms.FormInput;
        var FormDivider = Forms.FormDivider;
        if (!FormSection || !FormRow) return null;

        ensureStorage();
        var profile = storage.profile || "vr";
        var build = String(storage.buildNumber || 0);
        var caps = String(storage.capabilities || 0);
        var locale = storage.locale || "en-US";

        var children = [
            React.createElement(FormRow, {
                label: "Active profile",
                subLabel: (PLATFORM_PRESETS[profile] || PLATFORM_PRESETS.vr).label + " (" + profile + ")",
            }),
        ];

        // order groups: vr first, then mobile, desktop, console
        var order = [
            "vr",
            "quest",
            "quest3",
            "quest2",
            "mobile",
            "android",
            "ios",
            "iphone",
            "ipad",
            "desktop",
            "windows",
            "macos",
            "linux",
            "web",
            "browser",
            "console",
            "xbox",
            "playstation",
            "ps",
            "phone",
        ];
        var seen = {};
        order.forEach(function (key) {
            if (!PLATFORM_PRESETS[key] || seen[key]) return;
            seen[key] = true;
            children.push(
                React.createElement(FormRow, {
                    label: PLATFORM_PRESETS[key].label,
                    subLabel: key + " · " + PLATFORM_PRESETS[key].browser + " / " + PLATFORM_PRESETS[key].os,
                    onPress: function () {
                        storage.profile = key;
                    },
                    trailing: profile === key ? "✓" : undefined,
                })
            );
        });

        if (FormDivider) children.push(React.createElement(FormDivider, null));
        if (FormInput) {
            children.push(
                React.createElement(FormInput, {
                    title: "Build number (0 = profile default)",
                    value: build,
                    onChange: function (v) {
                        storage.buildNumber = Number(v) || 0;
                    },
                    placeholder: "630444",
                })
            );
            children.push(
                React.createElement(FormInput, {
                    title: "Capabilities (0 = auto)",
                    value: caps,
                    onChange: function (v) {
                        storage.capabilities = Number(v) || 0;
                    },
                    placeholder: "16381",
                })
            );
            children.push(
                React.createElement(FormInput, {
                    title: "Locale",
                    value: locale,
                    onChange: function (v) {
                        storage.locale = v || "en-US";
                    },
                    placeholder: "en-US",
                })
            );
        }
        children.push(
            React.createElement(FormRow, {
                label: "Restart Discord after changing profile",
                subLabel: "IDENTIFY only runs on connect — full restart required",
            })
        );

        return React.createElement(FormSection, { title: "VRSpoof" }, children);
    } catch (e) {
        log("Settings skip", String(e));
        return null;
    }
}

var plugin = {
    onLoad: function () {
        try {
            ensureStorage();
            var p = activePreset();
            log(
                "loaded profile=" +
                    p.label +
                    " browser=" +
                    p.browser +
                    " os=" +
                    p.os +
                    " device=" +
                    (p.device || "-")
            );

            try {
                var SuperProps = findByProps("getSuperProperties", "getSuperPropertiesBase64");
                if (SuperProps) {
                    if (typeof SuperProps.getSuperProperties === "function") {
                        safeUnpatch(instead("getSuperProperties", SuperProps, function () {
                            return buildProperties();
                        }));
                    }
                    if (typeof SuperProps.getSuperPropertiesBase64 === "function") {
                        safeUnpatch(
                            instead("getSuperPropertiesBase64", SuperProps, function () {
                                return encodeSuper(buildProperties());
                            })
                        );
                    }
                    log("SuperProperties patched");
                }
            } catch (e) {
                log("SuperProperties skip", String(e));
            }

            try {
                var Http = findByProps("get", "post", "put", "patch", "del");
                if (Http) {
                    var inject = function (args) {
                        if (!args || !args.length) return args;
                        var opts = args[1] || {};
                        var headers = Object.assign({}, opts.headers || {});
                        headers["X-Super-Properties"] = encodeSuper(buildProperties());
                        headers["User-Agent"] = activePreset().browser_user_agent || headers["User-Agent"];
                        headers["X-Discord-Locale"] = storage.locale || "en-US";
                        args[1] = Object.assign({}, opts, { headers: headers });
                        return args;
                    };
                    ["get", "post", "put", "patch", "del"].forEach(function (m) {
                        if (typeof Http[m] === "function") {
                            safeUnpatch(
                                before(m, Http, function (args) {
                                    inject(args);
                                })
                            );
                        }
                    });
                    log("HTTP headers patched");
                }
            } catch (e) {
                log("HTTP skip", String(e));
            }

            try {
                var Gateway =
                    findByProps("identify", "connect") ||
                    findByProps("sendIdentify") ||
                    findByProps("doIdentify");
                if (Gateway) {
                    ["identify", "sendIdentify", "doIdentify", "_doIdentify"].forEach(function (key) {
                        if (typeof Gateway[key] === "function") {
                            safeUnpatch(
                                before(key, Gateway, function (args) {
                                    try {
                                        var payload = args[0];
                                        if (payload && typeof payload === "object") {
                                            if (payload.op === 2 || payload.op === "2") {
                                                args[0] = injectIdentifyPayload(payload);
                                            } else if (payload.properties) {
                                                Object.assign(payload.properties, buildProperties());
                                            } else if (payload.d && typeof payload.d === "object") {
                                                args[0] = injectIdentifyPayload({
                                                    op: 2,
                                                    d: payload.d,
                                                });
                                            }
                                        }
                                    } catch (_) {}
                                    return args;
                                })
                            );
                            log("Gateway." + key + " patched");
                        }
                    });
                }
            } catch (e) {
                log("Gateway skip", String(e));
            }

            try {
                var orig = JSON.stringify;
                JSON.stringify = function (value) {
                    try {
                        if (value && typeof value === "object" && (value.op === 2 || value.op === "2")) {
                            value = injectIdentifyPayload(value);
                        }
                    } catch (_) {}
                    return orig.apply(this, arguments);
                };
                safeUnpatch(function () {
                    JSON.stringify = orig;
                });
                log("JSON.stringify IDENTIFY wrap active");
            } catch (e) {
                log("JSON.stringify skip", String(e));
            }
        } catch (e) {
            log("onLoad fatal", String(e));
        }
    },

    onUnload: function () {
        for (var i = 0; i < unpatches.length; i++) {
            try {
                unpatches[i]();
            } catch (_) {}
        }
        unpatches.length = 0;
        log("unloaded");
    },

    settings: Settings,
};

plugin.default = plugin;

try {
    if (typeof module !== "undefined" && module.exports) module.exports = plugin;
} catch (_) {}
