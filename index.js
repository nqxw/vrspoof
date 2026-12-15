/**
 * VRSpoof 1.5.0 by sy
 * Endcord / Revenge / Bunny / Vendetta device spoof (fade presets).
 * No import/export keywords — Endcord evals this as a function body.
 */

var __api = null;
try {
    if (typeof bunny !== "undefined" && bunny) __api = bunny;
} catch (_e0) {}
try {
    if (!__api && typeof vendetta !== "undefined" && vendetta) __api = vendetta;
} catch (_e1) {}
try {
    if (!__api && typeof globalThis !== "undefined") {
        __api = globalThis.bunny || globalThis.vendetta || null;
    }
} catch (_e2) {}
if (!__api) __api = {};

var metro = __api.metro || {};
var patcher = __api.patcher || {};
var storage = (__api.plugin && __api.plugin.storage) || {};
var logger = __api.logger || { log: function () {} };

function findByProps() {
    try {
        if (typeof metro.findByProps === "function") {
            return metro.findByProps.apply(metro, arguments);
        }
    } catch (_e) {}
    return null;
}

function instead(name, mod, fn) {
    try {
        if (typeof patcher.instead === "function") return patcher.instead(name, mod, fn);
    } catch (_e) {}
    return function () {};
}

function before(name, mod, fn) {
    try {
        if (typeof patcher.before === "function") return patcher.before(name, mod, fn);
    } catch (_e) {}
    return function () {};
}

function log() {
    try {
        var a = ["[VRSpoof]"];
        for (var i = 0; i < arguments.length; i++) a.push(arguments[i]);
        logger.log.apply(logger, a);
    } catch (_e) {}
}

function toast(msg) {
    try {
        var t = (__api.ui && __api.ui.toasts) || __api.toasts;
        if (t && typeof t.showToast === "function") t.showToast(String(msg));
    } catch (_e) {}
}

var PRESETS = {
    vr: {
        label: "Discord VR",
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest: {
        label: "Meta Quest",
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest3: {
        label: "Meta Quest 3",
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 3",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 3)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    quest2: {
        label: "Meta Quest 2",
        os: "android",
        browser: "Discord VR",
        device: "Oculus Quest 2",
        system_locale: "en-US",
        browser_user_agent: "DiscordVR/25.0.0 (Android 12; Quest 2)",
        browser_version: "25.0.0",
        os_version: "12",
        client_build_number: 250000,
        release_channel: "stable",
    },
    mobile: {
        label: "Android",
        os: "Android",
        browser: "Discord Android",
        device: "Pixel 8",
        system_locale: "en-US",
        browser_user_agent: "Discord-Android/349.9;ROM:14;Device:Pixel 8",
        browser_version: "349.9",
        os_version: "14",
        client_build_number: 349009,
        release_channel: "stable",
    },
    android: {
        label: "Android",
        os: "Android",
        browser: "Discord Android",
        device: "Pixel 8",
        system_locale: "en-US",
        browser_user_agent: "Discord-Android/349.9;ROM:14;Device:Pixel 8",
        browser_version: "349.9",
        os_version: "14",
        client_build_number: 349009,
        release_channel: "stable",
    },
    ios: {
        label: "iOS",
        os: "iOS",
        browser: "Discord iOS",
        device: "iPhone16,2",
        system_locale: "en-US",
        browser_user_agent: "Discord/349.0 CFNetwork/1490 Darwin/23.6.0",
        browser_version: "349.0",
        os_version: "18.0",
        client_build_number: 349000,
        release_channel: "stable",
    },
    desktop: {
        label: "Windows Desktop",
        os: "Windows",
        browser: "Discord Client",
        device: "",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "10.0.22631",
        client_build_number: 630444,
        release_channel: "stable",
    },
    windows: {
        label: "Windows Desktop",
        os: "Windows",
        browser: "Discord Client",
        device: "",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "10.0.22631",
        client_build_number: 630444,
        release_channel: "stable",
    },
    macos: {
        label: "macOS Desktop",
        os: "Mac OS X",
        browser: "Discord Client",
        device: "",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36",
        browser_version: "1.0.9266",
        os_version: "14.5.0",
        client_build_number: 630444,
        release_channel: "stable",
    },
    web: {
        label: "Web",
        os: "Windows",
        browser: "Discord Web",
        device: "",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "155.0.0.0",
        os_version: "10",
        client_build_number: 630444,
        release_channel: "stable",
    },
    console: {
        label: "Console",
        os: "Console",
        browser: "Discord Embedded",
        device: "Xbox Series X",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Safari/537.36 Edge/13.10586",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
    xbox: {
        label: "Xbox",
        os: "Console",
        browser: "Discord Embedded",
        device: "Xbox Series X",
        system_locale: "en-US",
        browser_user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Safari/537.36 Edge/13.10586",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
    playstation: {
        label: "PlayStation",
        os: "Console",
        browser: "Discord Embedded",
        device: "PlayStation 5",
        system_locale: "en-US",
        browser_user_agent: "Mozilla/5.0 (PlayStation 5 3.11) AppleWebKit/605.1.15 (KHTML, like Gecko)",
        browser_version: "",
        os_version: "",
        client_build_number: 1,
        release_channel: "stable",
    },
};

var ORDER = [
    "vr",
    "quest",
    "quest3",
    "quest2",
    "mobile",
    "android",
    "ios",
    "desktop",
    "windows",
    "macos",
    "web",
    "console",
    "xbox",
    "playstation",
];

function ensure() {
    try {
        if (typeof storage.profile !== "string" || !PRESETS[storage.profile]) storage.profile = "vr";
        if (typeof storage.buildNumber !== "number") storage.buildNumber = 0;
        if (typeof storage.locale !== "string") storage.locale = "en-US";
    } catch (_e) {}
}

function props() {
    ensure();
    var p = PRESETS[storage.profile] || PRESETS.vr;
    var build = storage.buildNumber > 0 ? Number(storage.buildNumber) : p.client_build_number;
    return {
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
        has_client_mods: false,
    };
}

function b64(obj) {
    var s = JSON.stringify(obj);
    try {
        return btoa(unescape(encodeURIComponent(s)));
    } catch (_e) {
        try {
            return btoa(s);
        } catch (_e2) {
            return "";
        }
    }
}

function injectOp2(data) {
    if (!data || typeof data !== "object") return data;
    if (data.op !== 2 && data.op !== "2") return data;
    var pr = props();
    var d = {};
    var src = data.d || {};
    for (var k in src) {
        if (Object.prototype.hasOwnProperty.call(src, k)) d[k] = src[k];
    }
    d.properties = pr;
    d.client_properties = pr;
    var out = {};
    for (var k2 in data) {
        if (Object.prototype.hasOwnProperty.call(data, k2)) out[k2] = data[k2];
    }
    out.d = d;
    return out;
}

var unpatches = [];

function keep(u) {
    if (typeof u === "function") unpatches.push(u);
}

function patchSuper() {
    try {
        var mod = findByProps("getSuperProperties", "getSuperPropertiesBase64");
        if (!mod) mod = findByProps("getSuperProperties");
        if (!mod) return;
        if (typeof mod.getSuperProperties === "function") {
            keep(
                instead("getSuperProperties", mod, function () {
                    return props();
                })
            );
            log("getSuperProperties");
        }
        if (typeof mod.getSuperPropertiesBase64 === "function") {
            keep(
                instead("getSuperPropertiesBase64", mod, function () {
                    return b64(props());
                })
            );
            log("getSuperPropertiesBase64");
        }
    } catch (e) {
        log("super skip", String(e));
    }
}

function patchHttp() {
    try {
        var Http = findByProps("get", "post", "put", "patch", "del");
        if (!Http) return;
        var methods = ["get", "post", "put", "patch", "del"];
        for (var i = 0; i < methods.length; i++) {
            (function (m) {
                if (typeof Http[m] !== "function") return;
                keep(
                    before(m, Http, function (args) {
                        try {
                            if (!args || !args.length) return;
                            var pr = props();
                            var xsp = b64(pr);
                            var ua = pr.browser_user_agent;
                            if (args[1] && typeof args[1] === "object") {
                                var h = {};
                                var old = args[1].headers || {};
                                for (var k in old) {
                                    if (Object.prototype.hasOwnProperty.call(old, k)) h[k] = old[k];
                                }
                                h["X-Super-Properties"] = xsp;
                                if (ua) h["User-Agent"] = ua;
                                h["X-Discord-Locale"] = pr.system_locale || "en-US";
                                args[1].headers = h;
                            }
                        } catch (_e) {}
                    })
                );
            })(methods[i]);
        }
        log("http");
    } catch (e) {
        log("http skip", String(e));
    }
}

function patchGateway() {
    try {
        var Gw =
            findByProps("identify", "connect") ||
            findByProps("sendIdentify") ||
            findByProps("doIdentify");
        if (!Gw) return;
        var keys = ["identify", "sendIdentify", "doIdentify", "_doIdentify"];
        for (var i = 0; i < keys.length; i++) {
            (function (key) {
                if (typeof Gw[key] !== "function") return;
                keep(
                    before(key, Gw, function (args) {
                        try {
                            if (args && args[0] && typeof args[0] === "object") {
                                if (args[0].op === 2 || args[0].op === "2") {
                                    args[0] = injectOp2(args[0]);
                                } else if (args[0].properties) {
                                    var pr = props();
                                    for (var k in pr) {
                                        if (Object.prototype.hasOwnProperty.call(pr, k)) {
                                            args[0].properties[k] = pr[k];
                                        }
                                    }
                                }
                            }
                        } catch (_e) {}
                    })
                );
                log("gw." + key);
            })(keys[i]);
        }
    } catch (e) {
        log("gw skip", String(e));
    }
}

function patchJson() {
    try {
        var orig = JSON.stringify;
        JSON.stringify = function (value) {
            try {
                if (value && typeof value === "object" && (value.op === 2 || value.op === "2")) {
                    value = injectOp2(value);
                }
            } catch (_e) {}
            return orig.apply(this, arguments);
        };
        keep(function () {
            JSON.stringify = orig;
        });
        log("json");
    } catch (e) {
        log("json skip", String(e));
    }
}

function start() {
    try {
        ensure();
        patchSuper();
        patchHttp();
        patchGateway();
        patchJson();
        var p = PRESETS[storage.profile] || PRESETS.vr;
        log("1.5.0 start", p.label, p.browser, p.os);
        toast("VRSpoof 1.5.0 · " + p.label + " · force-stop Discord to apply");
    } catch (e) {
        log("start error", String(e));
        try {
            toast("VRSpoof start error (still enabled)");
        } catch (_e) {}
    }
}

function stop() {
    try {
        for (var i = 0; i < unpatches.length; i++) {
            try {
                unpatches[i]();
            } catch (_e) {}
        }
        unpatches.length = 0;
        log("stop");
    } catch (e) {
        log("stop error", String(e));
    }
}

function SettingsUI() {
    try {
        var React = (metro.common && metro.common.React) || null;
        if (!React) return null;

        var Forms = findByProps("FormSection", "FormRow") || {};
        var FormSection = Forms.FormSection;
        var FormRow = Forms.FormRow;
        var FormDivider = Forms.FormDivider;
        if (!FormSection || !FormRow) return null;

        ensure();
        var cur = storage.profile || "vr";
        var kids = [];

        kids.push(
            React.createElement(FormRow, {
                label: "VRSpoof 1.5.0",
                subLabel: "Active: " + ((PRESETS[cur] && PRESETS[cur].label) || cur),
            })
        );

        if (FormDivider) kids.push(React.createElement(FormDivider, null));

        for (var i = 0; i < ORDER.length; i++) {
            (function (key) {
                var pr = PRESETS[key];
                if (!pr) return;
                kids.push(
                    React.createElement(FormRow, {
                        label: pr.label,
                        subLabel: key + " · " + pr.browser + " / " + pr.os,
                        onPress: function () {
                            try {
                                storage.profile = key;
                                toast("VRSpoof → " + pr.label + " · force-stop Discord");
                            } catch (_e) {}
                        },
                        trailing: cur === key ? "✓" : undefined,
                    })
                );
            })(ORDER[i]);
        }

        if (FormDivider) kids.push(React.createElement(FormDivider, null));

        kids.push(
            React.createElement(FormRow, {
                label: "Force re-patch",
                subLabel: "Re-run hooks now",
                onPress: function () {
                    try {
                        stop();
                        start();
                    } catch (_e) {}
                },
            })
        );

        kids.push(
            React.createElement(FormRow, {
                label: "After changing profile",
                subLabel: "Force-stop Discord completely, then reopen",
            })
        );

        return React.createElement(FormSection, { title: "Device spoof" }, kids);
    } catch (e) {
        log("settings error", String(e));
        return null;
    }
}

var plugin = {
    onLoad: start,
    onUnload: stop,
    start: start,
    stop: stop,
    settings: SettingsUI,
    SettingsComponent: SettingsUI,
};

plugin.default = plugin;

try {
    if (typeof module !== "undefined" && module.exports) {
        module.exports = plugin;
    }
} catch (_e) {}
