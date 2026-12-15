/*
 * VRSpoof v1.3.0 — Endcord Mobile / Vendetta / Revenge / Bunny
 * Spoofs IDENTIFY properties, X-Super-Properties, User-Agent, build.
 * Now includes VR headset (Quest Browser) and console (PlayStation/Xbox
 * voice-overlay) device profiles alongside desktop/mobile/web.
 *
 * Install: point plugin installer at the RAW folder URL containing
 * manifest.json + index.js (both must be at the same path level).
 *
 * e.g. https://raw.githubusercontent.com/<user>/vrspoof/main/
 * where main/ contains manifest.json and index.js directly.
 */

// ─── Vendetta/Revenge/Bunny API shim ────────────────────────────────────────
// Pull APIs from the global the client exposes, fall back gracefully.
var _vd = (typeof vendetta !== "undefined" && vendetta) ||
          (typeof window !== "undefined" && window.vendetta) || {};
var _findByProps = (_vd.metro && _vd.metro.findByProps) ||
                  (typeof findByProps !== "undefined" && findByProps) ||
                  function() { return null; };
var _instead = (_vd.patcher && _vd.patcher.instead) ||
               (typeof instead !== "undefined" && instead) ||
               function() { return function() {}; };
var _before  = (_vd.patcher && _vd.patcher.before) ||
               (typeof before !== "undefined" && before) ||
               function() { return function() {}; };

// Plugin storage can vanish across hot-reloads on some loaders; keep a
// same-session fallback on globalThis so settings survive onUnload/onLoad
// even when the real storage proxy isn't found (still lost on full app
// restart, but that's the best a last-resort fallback can do).
var _storageFallback = (typeof globalThis !== "undefined" && globalThis.__vrspoof_storage_fallback) || {};
if (typeof globalThis !== "undefined") globalThis.__vrspoof_storage_fallback = _storageFallback;
var _storage = (_vd.plugin && _vd.plugin.storage) ||
               (typeof storage !== "undefined" && storage) || _storageFallback;

var _logger  = (_vd.logger) ||
               (typeof logger !== "undefined" && logger) || null;

function log() {
    var args = Array.prototype.slice.call(arguments);
    args.unshift("[VRSpoof]");
    try {
        if (_logger && typeof _logger.log === "function") _logger.log.apply(_logger, args);
        else if (_logger && typeof _logger.info === "function") _logger.info.apply(_logger, args);
        else console.log.apply(console, args);
    } catch(_) {
        try { console.log.apply(console, args); } catch(__) { /* give up quietly */ }
    }
}

// ─── Profiles ───────────────────────────────────────────────────────────────
var PROFILES = {
    chrome156: {
        name: "Chrome 156 (Windows)",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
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
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36",
        browser_version: "157.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    chrome135: {
        name: "Chrome 135 (Windows)",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
        browser_version: "135.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    discord_client: {
        name: "Discord Desktop",
        os: "Windows",
        browser: "Discord Client",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9212 Chrome/134.0.6998.205 Electron/35.3.0 Safari/537.36",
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
        name: "Chrome Web (generic)",
        os: "Windows",
        browser: "Chrome",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36",
        browser_version: "156.0.0.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    firefox: {
        name: "Firefox 136 (Windows)",
        os: "Windows",
        browser: "Firefox",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:136.0) Gecko/20100101 Firefox/136.0",
        browser_version: "136.0",
        os_version: "10",
        client_build_number: 676376,
        capabilities: 16381,
    },
    mac_safari: {
        name: "Safari (macOS)",
        os: "Mac OS X",
        browser: "Safari",
        device: "",
        browser_user_agent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15",
        browser_version: "17.4.1",
        os_version: "14.4.1",
        client_build_number: 676376,
        capabilities: 16381,
    },
    quest_vr: {
        name: "Meta Quest (VR Browser)",
        os: "Android",
        browser: "Oculus Browser",
        device: "Quest",
        browser_user_agent: "Mozilla/5.0 (Linux; Android 14; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/37.0.0.0.0 SamsungBrowser/4.0 Chrome/126.0.6478.40 VR Safari/537.36",
        browser_version: "37.0.0.0.0",
        os_version: "14",
        client_build_number: 676376,
        capabilities: 16381,
    },
    quest_native: {
        name: "Discord on Quest (native panel)",
        os: "Android",
        browser: "Discord Android",
        device: "Quest",
        browser_user_agent: "Discord-Android/302000",
        browser_version: "302.0",
        os_version: "14",
        client_build_number: 676376,
        capabilities: 16381,
    },
    playstation: {
        name: "PlayStation (console overlay)",
        os: "PlayStation",
        browser: "Discord Embedded",
        device: "PlayStation 5",
        browser_user_agent: "Mozilla/5.0 (PlayStation; PlayStation 5/5.00) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Safari/605.1.15",
        browser_version: "5.00",
        os_version: "5.00",
        client_build_number: 676376,
        capabilities: 16381,
    },
    xbox: {
        name: "Xbox (console overlay)",
        os: "Xbox",
        browser: "Discord Embedded",
        device: "Xbox Series X",
        browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox One) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.5112.0 Safari/537.36 Edge/44.18363.8131",
        browser_version: "104.0.5112.0",
        os_version: "10.0.25398.5011",
        client_build_number: 676376,
        capabilities: 16381,
    },
};

// Device-class groups, exposed to the settings UI so profiles can be
// filtered by category instead of one long flat chip list.
var PROFILE_GROUPS = [
    { label: "Desktop",  keys: ["chrome156", "chrome157", "chrome135", "discord_client", "firefox", "mac_safari", "web"] },
    { label: "Mobile",   keys: ["ios", "android"] },
    { label: "VR",       keys: ["quest_vr", "quest_native"] },
    { label: "Console",  keys: ["playstation", "xbox"] },
];

// ─── Storage defaults ────────────────────────────────────────────────────────
if (!_storage.profile)                       _storage.profile = "chrome156";
if (_storage.buildNumber === undefined)      _storage.buildNumber = 0;
if (_storage.capabilities === undefined)     _storage.capabilities = 0;
if (!_storage.locale)                        _storage.locale = "en-US";
if (_storage.forceHasClientModsFalse === undefined) _storage.forceHasClientModsFalse = true;
if (_storage.rotateLaunchIds === undefined)  _storage.rotateLaunchIds = true;
if (_storage.patchJsonStringify === undefined) _storage.patchJsonStringify = true;
if (_storage.patchHttpHeaders === undefined)   _storage.patchHttpHeaders = true;

// ─── Utilities ───────────────────────────────────────────────────────────────
function uuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
        var r = (Math.random() * 16) | 0;
        var v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

function uuidMasked() {
    var bytes = [];
    for (var i = 0; i < 16; i++) bytes.push((Math.random() * 256) | 0);
    var clear = [0, 128, 16, 16, 8, 16, 8, 0, 32, 129, 0, 64, 1, 0, 8, 0];
    for (var j = 0; j < 16; j++) bytes[j] &= ~clear[j] & 0xff;
    var hex = bytes.map(function(b) { return b.toString(16).padStart(2, "0"); }).join("");
    return hex.slice(0,8)+"-"+hex.slice(8,12)+"-"+hex.slice(12,16)+"-"+hex.slice(16,20)+"-"+hex.slice(20);
}

// UTF-8 safe base64 encoder that doesn't depend on btoa/unescape, which
// aren't guaranteed to exist in Hermes (RN's JS engine) — this was the
// main reason X-Super-Properties silently came out empty/wrong on some
// mobile builds.
var _B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function utf8Bytes(str) {
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
        var code = str.charCodeAt(i);
        if (code < 0x80) {
            bytes.push(code);
        } else if (code < 0x800) {
            bytes.push(0xC0 | (code >> 6), 0x80 | (code & 0x3F));
        } else if (code >= 0xD800 && code <= 0xDBFF && i + 1 < str.length) {
            var low = str.charCodeAt(i + 1);
            if (low >= 0xDC00 && low <= 0xDFFF) {
                var cp = 0x10000 + (((code - 0xD800) << 10) | (low - 0xDC00));
                bytes.push(
                    0xF0 | (cp >> 18),
                    0x80 | ((cp >> 12) & 0x3F),
                    0x80 | ((cp >> 6) & 0x3F),
                    0x80 | (cp & 0x3F)
                );
                i++;
            } else {
                bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F));
            }
        } else {
            bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F));
        }
    }
    return bytes;
}

function b64FromBytes(bytes) {
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
        var b0 = bytes[i];
        var b1 = bytes[i + 1];
        var b2 = bytes[i + 2];
        var triplet = (b0 << 16) | ((b1 !== undefined ? b1 : 0) << 8) | (b2 !== undefined ? b2 : 0);
        out += _B64_CHARS[(triplet >> 18) & 0x3F];
        out += _B64_CHARS[(triplet >> 12) & 0x3F];
        out += b1 !== undefined ? _B64_CHARS[(triplet >> 6) & 0x3F] : "=";
        out += b2 !== undefined ? _B64_CHARS[triplet & 0x3F] : "=";
    }
    return out;
}

function encodeSuper(props) {
    var json = JSON.stringify(props);
    if (typeof btoa === "function") {
        try { return btoa(unescape(encodeURIComponent(json))); } catch(_) { /* fall through */ }
    }
    if (typeof Buffer !== "undefined" && Buffer && typeof Buffer.from === "function") {
        try { return Buffer.from(json, "utf8").toString("base64"); } catch(_) { /* fall through */ }
    }
    return b64FromBytes(utf8Bytes(json));
}

function activeProfile() {
    return PROFILES[_storage.profile] || PROFILES.chrome156;
}

function buildProperties() {
    var p = activeProfile();
    var build = (_storage.buildNumber && _storage.buildNumber > 0)
        ? Number(_storage.buildNumber)
        : p.client_build_number;
    var props = {
        os: p.os,
        browser: p.browser,
        device: p.device,
        system_locale: _storage.locale || "en-US",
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
        has_client_mods: _storage.forceHasClientModsFalse ? false : undefined,
        client_launch_id: _storage.rotateLaunchIds ? uuid() : undefined,
        launch_signature: _storage.rotateLaunchIds ? uuidMasked() : undefined,
        client_app_state: "focused",
    };
    // remove undefined keys
    Object.keys(props).forEach(function(k) { if (props[k] === undefined) delete props[k]; });
    return props;
}

function getCapabilities() {
    var p = activeProfile();
    return (_storage.capabilities && _storage.capabilities > 0)
        ? Number(_storage.capabilities)
        : p.capabilities;
}

// ─── Plugin state ─────────────────────────────────────────────────────────────
var unpatches = [];
var _origJsonStringify = null;

// ─── Patch helpers ────────────────────────────────────────────────────────────
function patchSuperProperties() {
    try {
        var SuperProps = _findByProps("getSuperProperties", "getSuperPropertiesBase64");
        if (!SuperProps) SuperProps = _findByProps("getSuperPropertiesBase64");
        if (!SuperProps) return;
        if (typeof SuperProps.getSuperProperties === "function") {
            unpatches.push(_instead("getSuperProperties", SuperProps, function() {
                return buildProperties();
            }));
        }
        if (typeof SuperProps.getSuperPropertiesBase64 === "function") {
            unpatches.push(_instead("getSuperPropertiesBase64", SuperProps, function() {
                return encodeSuper(buildProperties());
            }));
        }
        log("patched SuperProperties");
    } catch(e) { log("SuperProperties skip:", String(e)); }
}

function patchHttpHeaders() {
    if (!_storage.patchHttpHeaders) return;
    try {
        var Http = _findByProps("get", "post", "put", "patch", "del")
                || _findByProps("APIRequest", "request");
        if (!Http) return;
        var injectHeaders = function(args) {
            try {
                var opts = args[1] || (args[1] = {});
                var headers = opts.headers || (opts.headers = {});
                headers["X-Super-Properties"] = encodeSuper(buildProperties());
                headers["User-Agent"] = activeProfile().browser_user_agent;
                headers["X-Discord-Locale"] = _storage.locale || "en-US";
            } catch(_) {}
            return args;
        };
        ["get", "post", "put", "patch", "del", "request"].forEach(function(m) {
            if (typeof Http[m] === "function") {
                unpatches.push(_before(m, Http, injectHeaders));
            }
        });
        log("patched HTTP headers");
    } catch(e) { log("HTTP skip:", String(e)); }
}

function patchGatewayIdentify() {
    try {
        var GW = _findByProps("identify", "connect")
              || _findByProps("_doIdentify");
        if (!GW) return;
        var identifyMethods = ["identify", "_doIdentify", "sendIdentify"];
        identifyMethods.forEach(function(m) {
            if (typeof GW[m] !== "function") return;
            unpatches.push(_before(m, GW, function(args) {
                try {
                    var d = args[0];
                    // "identify" is a common method name on analytics SDKs
                    // too (Segment, Amplitude: identify(userId, traits)).
                    // Only touch the payload when it actually looks like a
                    // Discord gateway IDENTIFY body — otherwise this was
                    // silently corrupting unrelated calls on some builds.
                    var looksLikeDiscordIdentify =
                        d && typeof d === "object" &&
                        (typeof d.token === "string" || "capabilities" in d || "properties" in d);
                    if (!looksLikeDiscordIdentify) return args;

                    d.properties = Object.assign({}, d.properties || {}, buildProperties());
                    d.capabilities = getCapabilities();
                    if (_storage.forceHasClientModsFalse) d.properties.has_client_mods = false;
                } catch(_) { /* leave args untouched on any failure */ }
                return args;
            }));
            log("patched Gateway." + m);
        });
    } catch(e) { log("Gateway skip:", String(e)); }
}

function patchJsonStringify() {
    if (!_storage.patchJsonStringify) return;
    try {
        _origJsonStringify = JSON.stringify;
        JSON.stringify = function(value) {
            try {
                if (
                    value && typeof value === "object" &&
                    (value.op === 2 || value.op === "2") &&
                    value.d && typeof value.d === "object"
                ) {
                    value = {
                        op: value.op,
                        d: Object.assign({}, value.d, {
                            properties: Object.assign({}, value.d.properties || {}, buildProperties()),
                            capabilities: getCapabilities(),
                        }),
                    };
                }
            } catch(_) {}
            return _origJsonStringify.apply(this, arguments);
        };
        unpatches.push(function() {
            if (_origJsonStringify) JSON.stringify = _origJsonStringify;
        });
        log("wrapped JSON.stringify (op:2 IDENTIFY)");
    } catch(e) { log("JSON.stringify skip:", String(e)); }
}

function patchUserAgent() {
    // navigator often doesn't exist at all in bare React Native / Hermes —
    // referencing the bare identifier would throw a ReferenceError before
    // the try/catch even runs. Guard with typeof first.
    if (typeof navigator === "undefined" || !navigator) {
        log("navigator unavailable, skipping UA patch (normal on RN)");
        return;
    }
    try {
        var ua = activeProfile().browser_user_agent;
        Object.defineProperty(navigator, "userAgent", { get: function() { return ua; }, configurable: true });
        log("patched navigator.userAgent");
    } catch(e) {
        log("navigator.userAgent not configurable, skipped:", String(e));
    }
}

// ─── Settings page (React Native / Revenge) ──────────────────────────────────
function buildSettingsPage() {
    try {
        var React = _findByProps("createElement") || (typeof React !== "undefined" && React);
        if (!React || !React.createElement) return null;
        var RN = _findByProps("Text", "View", "ScrollView", "TouchableOpacity", "Switch")
              || (typeof ReactNative !== "undefined" && ReactNative);
        if (!RN) return null;

        var Text             = RN.Text;
        var View             = RN.View;
        var ScrollView       = RN.ScrollView;
        var TouchableOpacity = RN.TouchableOpacity;
        var Switch           = RN.Switch;

        function SettingsPage() {
            // minimal hook-free approach: use a render-trigger counter
            var _state = { tick: 0 };
            var forceUpdate = null;
            try {
                var useState = React.useState;
                var arr = useState(0);
                _state.tick = arr[0];
                forceUpdate = arr[1];
            } catch(_) {}

            function bump() { if (forceUpdate) forceUpdate(function(t) { return t + 1; }); }

            function setProfile(key) {
                _storage.profile = key;
                bump();
                log("profile →", key);
            }

            function toggleBool(key) {
                _storage[key] = !_storage[key];
                bump();
            }

            var cur = _storage.profile || "chrome156";
            var curProfile = PROFILES[cur] || PROFILES.chrome156;

            var s = {
                scroll:   { padding: 16, backgroundColor: "#111" },
                section:  { marginBottom: 20 },
                groupLbl: { color: "#5865F2", fontSize: 10, fontWeight: "bold", marginTop: 10, marginBottom: 6, letterSpacing: 1 },
                label:    { color: "#aaa", fontSize: 11, marginBottom: 6, letterSpacing: 1 },
                chip:     { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, marginBottom: 8 },
                chipRow:  { flexDirection: "row", flexWrap: "wrap" },
                chipTxt:  { fontSize: 13 },
                row:      { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#222" },
                rowTxt:   { color: "#ddd", fontSize: 14 },
                sub:      { color: "#666", fontSize: 11, marginTop: 2 },
                ua:       { color: "#555", fontSize: 11, marginTop: 10, fontFamily: "monospace" },
            };

            function chipFor(key) {
                var active = key === cur;
                var p = PROFILES[key];
                if (!p) return null;
                return React.createElement(TouchableOpacity, {
                    key: key,
                    onPress: function() { setProfile(key); },
                    style: Object.assign({}, s.chip, { backgroundColor: active ? "#5865F2" : "#2a2a2a" }),
                }, React.createElement(Text, { style: Object.assign({}, s.chipTxt, { color: active ? "#fff" : "#aaa" }) }, p.name));
            }

            // Profiles grouped by device class (Desktop/Mobile/VR/Console)
            // instead of one flat 11-entry list — much easier to scan now
            // that VR headset and console profiles are in the mix.
            var groupBlocks = PROFILE_GROUPS.map(function(group) {
                return React.createElement(View, { key: group.label },
                    React.createElement(Text, { style: s.groupLbl }, group.label.toUpperCase()),
                    React.createElement(View, { style: s.chipRow }, group.keys.map(chipFor))
                );
            });

            function boolRow(label, sub, key) {
                return React.createElement(View, { style: s.row },
                    React.createElement(View, null,
                        React.createElement(Text, { style: s.rowTxt }, label),
                        React.createElement(Text, { style: s.sub }, sub)
                    ),
                    React.createElement(Switch, {
                        value: !!_storage[key],
                        onValueChange: function() { toggleBool(key); },
                        trackColor: { true: "#5865F2", false: "#444" },
                    })
                );
            }

            return React.createElement(ScrollView, { style: s.scroll },
                React.createElement(View, { style: s.section },
                    React.createElement(Text, { style: s.label }, "ACTIVE PROFILE"),
                    groupBlocks,
                    React.createElement(Text, { style: s.ua }, curProfile.browser_user_agent)
                ),
                React.createElement(View, { style: s.section },
                    React.createElement(Text, { style: s.label }, "OPTIONS"),
                    boolRow("Force has_client_mods: false", "Hides that a mod client is in use", "forceHasClientModsFalse"),
                    boolRow("Rotate launch IDs", "Fresh client_launch_id + launch_signature each session", "rotateLaunchIds"),
                    boolRow("Patch JSON.stringify", "Intercept op:2 IDENTIFY at serialisation level", "patchJsonStringify"),
                    boolRow("Patch HTTP headers", "Inject X-Super-Properties + User-Agent into every request", "patchHttpHeaders")
                )
            );
        }

        return SettingsPage;
    } catch(e) {
        log("settings UI unavailable:", String(e));
        return null;
    }
}

// ─── Plugin export ─────────────────────────────────────────────────────────────
var plugin = {
    onLoad: function() {
        var p = activeProfile();
        log("loaded | profile=" + p.name + " | build=" + (_storage.buildNumber || p.client_build_number) + " | caps=" + getCapabilities());

        patchSuperProperties();
        patchHttpHeaders();
        patchGatewayIdentify();
        patchJsonStringify();
        patchUserAgent();

        log("all patches applied");
    },

    onUnload: function() {
        for (var i = 0; i < unpatches.length; i++) {
            try { unpatches[i](); } catch(_) {}
        }
        unpatches.length = 0;
        if (_origJsonStringify) {
            JSON.stringify = _origJsonStringify;
            _origJsonStringify = null;
        }
        log("unloaded, all patches removed");
    },

    settings: buildSettingsPage(),
};

export default plugin;
