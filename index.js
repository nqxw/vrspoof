/**
 * VRSpoof 1.9.0 by sy
 * Device spoof for Endcord / Revenge / Bunny / Vendetta.
 * Dual-key props (browser + $browser), force gateway reconnect,
 * hard WebSocket/XHR/fetch/SuperProperties/HTTP wraps.
 * No static imports — eval body only.
 */

var __api = null;
try { if (typeof bunny !== "undefined" && bunny) __api = bunny; } catch (_e0) {}
try { if (!__api && typeof vendetta !== "undefined" && vendetta) __api = vendetta; } catch (_e1) {}
try {
  if (!__api && typeof globalThis !== "undefined")
    __api = globalThis.bunny || globalThis.vendetta || globalThis.revenge || null;
} catch (_e2) {}
if (!__api) __api = {};

var metro = __api.metro || {};
var patcher = __api.patcher || {};
var logger = __api.logger || { log: function () {} };

var storage = null;
try {
  if (__api.plugin && __api.plugin.storage) storage = __api.plugin.storage;
} catch (_e) {}
try {
  if (!storage && __api.storage && typeof __api.storage.createStorage === "function")
    storage = __api.storage.createStorage("vrspoof.json");
} catch (_e2) {}
if (!storage) storage = { profile: "vr", buildNumber: 0, locale: "en-US", pickerOnStart: false };

function findByProps() {
  try {
    if (typeof metro.findByProps === "function")
      return metro.findByProps.apply(metro, arguments);
  } catch (_e) {}
  try {
    if (typeof metro.find === "function") {
      var keys = Array.prototype.slice.call(arguments);
      return metro.find(function (m) {
        if (!m) return false;
        for (var i = 0; i < keys.length; i++) if (!(keys[i] in m)) return false;
        return true;
      });
    }
  } catch (_e2) {}
  return null;
}
function findByStoreName(name) {
  try {
    if (typeof metro.findByStoreName === "function") return metro.findByStoreName(name);
  } catch (_e) {}
  return null;
}
function instead(n, m, f) {
  try {
    if (typeof patcher.instead === "function") return patcher.instead(n, m, f);
  } catch (_e) {}
  return null;
}
function before(n, m, f) {
  try {
    if (typeof patcher.before === "function") return patcher.before(n, m, f);
  } catch (_e) {}
  return null;
}
function after(n, m, f) {
  try {
    if (typeof patcher.after === "function") return patcher.after(n, m, f);
  } catch (_e) {}
  return null;
}
function log() {
  try {
    var a = ["[VRSpoof]"];
    for (var i = 0; i < arguments.length; i++) a.push(arguments[i]);
    if (logger && logger.log) logger.log.apply(logger, a);
    else if (typeof console !== "undefined") console.log.apply(console, a);
  } catch (_e) {}
}
function toast(msg) {
  try {
    var t = (__api.ui && __api.ui.toasts) || __api.toasts;
    if (t && typeof t.showToast === "function") {
      t.showToast(String(msg));
      return;
    }
  } catch (_e) {}
  log("toast:", msg);
}

/* fade presets — VR: os=android + browser=Discord VR */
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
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
    release_channel: "stable"
  }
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
  "playstation"
];

var STATS = { identifies: 0, headers: 0, superCalls: 0, reconnects: 0 };
var unpatches = [];
function keep(u) {
  if (typeof u === "function") unpatches.push(u);
}

function ensure() {
  try {
    if (typeof storage.profile !== "string" || !PRESETS[storage.profile]) storage.profile = "vr";
    if (typeof storage.buildNumber !== "number") storage.buildNumber = 0;
    if (typeof storage.locale !== "string") storage.locale = "en-US";
    if (typeof storage.pickerOnStart !== "boolean") storage.pickerOnStart = false;
  } catch (_e) {}
}

/** modern + legacy $ keys so both client paths see the spoof */
function props() {
  ensure();
  var p = PRESETS[storage.profile] || PRESETS.vr;
  var build = storage.buildNumber > 0 ? Number(storage.buildNumber) : p.client_build_number;
  var base = {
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
    has_client_mods: false
  };
  /* legacy dollar keys — some paths still read these */
  base.$os = base.os;
  base.$browser = base.browser;
  base.$device = base.device;
  return base;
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
  var k;
  for (k in src) if (Object.prototype.hasOwnProperty.call(src, k)) d[k] = src[k];
  d.properties = pr;
  d.client_properties = pr;
  var out = {};
  for (k in data) if (Object.prototype.hasOwnProperty.call(data, k)) out[k] = data[k];
  out.d = d;
  STATS.identifies++;
  log(
    "IDENTIFY #" + STATS.identifies,
    "browser=" + pr.browser,
    "os=" + pr.os,
    "device=" + (pr.device || "-")
  );
  return out;
}

function injectPayloadString(str) {
  if (typeof str !== "string" || str.length < 8) return str;
  if (str.indexOf('"op":2') === -1 && str.indexOf('"op": 2') === -1) return str;
  try {
    var parsed = JSON.parse(str);
    var fixed = injectOp2(parsed);
    if (fixed !== parsed) return JSON.stringify(fixed);
  } catch (_e) {}
  return str;
}

function setProfile(key) {
  try {
    if (!PRESETS[key]) return;
    storage.profile = key;
    toast("VRSpoof → " + PRESETS[key].label + " · reconnecting…");
    log("profile set", key);
    try {
      forceReconnect();
    } catch (_e) {}
  } catch (_e2) {}
}

/* ---------- hard wraps ---------- */

function patchWebSocket() {
  try {
    var WS = typeof WebSocket !== "undefined" ? WebSocket : null;
    if (!WS || !WS.prototype) {
      log("ws: no WebSocket");
      return;
    }
    var orig = WS.prototype.send;
    if (typeof orig !== "function") return;
    WS.prototype.send = function (data) {
      try {
        if (typeof data === "string") data = injectPayloadString(data);
        else if (data && typeof data === "object" && !(data instanceof ArrayBuffer) && !(typeof Uint8Array !== "undefined" && data instanceof Uint8Array)) {
          if (data.op === 2 || data.op === "2") data = injectOp2(data);
        }
      } catch (_e) {}
      return orig.call(this, data);
    };
    keep(function () {
      WS.prototype.send = orig;
    });
    log("ws ok");
  } catch (e) {
    log("ws fail", String(e));
  }
}

function patchXHR() {
  try {
    var XHR = typeof XMLHttpRequest !== "undefined" ? XMLHttpRequest : null;
    if (!XHR || !XHR.prototype) {
      log("xhr: none");
      return;
    }
    var origOpen = XHR.prototype.open;
    var origSet = XHR.prototype.setRequestHeader;
    var origSend = XHR.prototype.send;

    XHR.prototype.open = function (method, url) {
      try {
        this.__vr_url = url;
        this.__vr_headers = {};
      } catch (_e) {}
      return origOpen.apply(this, arguments);
    };

    XHR.prototype.setRequestHeader = function (name, value) {
      try {
        var n = String(name || "");
        var lower = n.toLowerCase();
        if (lower === "x-super-properties") {
          value = b64(props());
          STATS.headers++;
        } else if (lower === "user-agent") {
          var ua = props().browser_user_agent;
          if (ua) value = ua;
        }
        if (!this.__vr_headers) this.__vr_headers = {};
        this.__vr_headers[n] = value;
      } catch (_e) {}
      return origSet.apply(this, arguments);
    };

    XHR.prototype.send = function (body) {
      try {
        var pr = props();
        var xsp = b64(pr);
        if (this.__vr_headers && !this.__vr_headers["X-Super-Properties"] && !this.__vr_headers["x-super-properties"]) {
          try {
            origSet.call(this, "X-Super-Properties", xsp);
            STATS.headers++;
          } catch (_e) {}
        }
        if (pr.browser_user_agent) {
          try {
            origSet.call(this, "User-Agent", pr.browser_user_agent);
          } catch (_e2) {}
        }
      } catch (_e3) {}
      return origSend.apply(this, arguments);
    };

    keep(function () {
      XHR.prototype.open = origOpen;
      XHR.prototype.setRequestHeader = origSet;
      XHR.prototype.send = origSend;
    });
    log("xhr ok");
  } catch (e) {
    log("xhr fail", String(e));
  }
}

function patchFetch() {
  try {
    if (typeof globalThis === "undefined" || typeof globalThis.fetch !== "function") {
      log("fetch: none");
      return;
    }
    var orig = globalThis.fetch;
    globalThis.fetch = function (input, init) {
      try {
        init = init || {};
        var headers = init.headers || {};
        var pr = props();
        var xsp = b64(pr);
        if (typeof Headers !== "undefined" && headers instanceof Headers) {
          headers.set("X-Super-Properties", xsp);
          if (pr.browser_user_agent) headers.set("User-Agent", pr.browser_user_agent);
        } else {
          var h = {};
          var k;
          if (headers && typeof headers === "object") {
            for (k in headers) if (Object.prototype.hasOwnProperty.call(headers, k)) h[k] = headers[k];
          }
          h["X-Super-Properties"] = xsp;
          if (pr.browser_user_agent) h["User-Agent"] = pr.browser_user_agent;
          h["X-Discord-Locale"] = pr.system_locale || "en-US";
          init.headers = h;
        }
        STATS.headers++;
      } catch (_e) {}
      return orig.call(this, input, init);
    };
    keep(function () {
      globalThis.fetch = orig;
    });
    log("fetch ok");
  } catch (e) {
    log("fetch fail", String(e));
  }
}

/** wrap a method both via patcher and direct assignment */
function hardInstead(obj, name, replacement) {
  if (!obj || typeof obj[name] !== "function") return;
  var orig = obj[name];
  var wrapped = function () {
    return replacement.apply(this, arguments);
  };
  try {
    var u = instead(name, obj, function () {
      return replacement.apply(this, arguments);
    });
    if (u) keep(u);
  } catch (_e) {}
  try {
    obj[name] = wrapped;
    keep(function () {
      try {
        obj[name] = orig;
      } catch (_e2) {}
    });
  } catch (_e3) {}
}

function patchSuper() {
  var tries = [
    ["getSuperProperties", "getSuperPropertiesBase64"],
    ["getSuperProperties"],
    ["getClientProperties"],
    ["getEncodedSuperProperties"],
    ["superProperties"]
  ];
  var hit = 0;
  for (var i = 0; i < tries.length; i++) {
    try {
      var mod = findByProps.apply(null, tries[i]);
      if (!mod) continue;
      if (typeof mod.getSuperProperties === "function") {
        hardInstead(mod, "getSuperProperties", function () {
          STATS.superCalls++;
          return props();
        });
        hit++;
        log("super.getSuperProperties");
      }
      if (typeof mod.getSuperPropertiesBase64 === "function") {
        hardInstead(mod, "getSuperPropertiesBase64", function () {
          STATS.superCalls++;
          return b64(props());
        });
        hit++;
        log("super.getSuperPropertiesBase64");
      }
      if (typeof mod.getClientProperties === "function") {
        hardInstead(mod, "getClientProperties", function () {
          STATS.superCalls++;
          return props();
        });
        hit++;
        log("super.getClientProperties");
      }
      if (typeof mod.getEncodedSuperProperties === "function") {
        hardInstead(mod, "getEncodedSuperProperties", function () {
          STATS.superCalls++;
          return b64(props());
        });
        hit++;
      }
      if (mod.superProperties && typeof mod.superProperties === "object") {
        try {
          var pr = props();
          for (var k in pr)
            if (Object.prototype.hasOwnProperty.call(pr, k)) mod.superProperties[k] = pr[k];
        } catch (_e) {}
      }
    } catch (e) {
      log("super skip", String(e));
    }
  }
  if (!hit) log("super: no modules found");
}

function patchHttp() {
  try {
    var Http =
      findByProps("get", "post", "put", "patch", "del") ||
      findByProps("get", "post", "put") ||
      findByProps("getAPIBaseURL");
    if (!Http) {
      log("http: not found");
      return;
    }
    ["get", "post", "put", "patch", "del", "delete"].forEach(function (m) {
      if (typeof Http[m] !== "function") return;
      var u = before(m, Http, function (args) {
        try {
          if (!args || !args.length) return;
          var pr = props();
          var xsp = b64(pr);
          var ua = pr.browser_user_agent;
          var optIdx = typeof args[0] === "string" ? 1 : 0;
          if (!args[optIdx] || typeof args[optIdx] !== "object") {
            if (optIdx === 1) args[1] = { headers: {} };
            else return;
          }
          var h = {};
          var old = args[optIdx].headers || {};
          var k;
          for (k in old) if (Object.prototype.hasOwnProperty.call(old, k)) h[k] = old[k];
          h["X-Super-Properties"] = xsp;
          if (ua) h["User-Agent"] = ua;
          h["X-Discord-Locale"] = pr.system_locale || "en-US";
          args[optIdx].headers = h;
          STATS.headers++;
        } catch (_e) {}
      });
      if (u) keep(u);
    });
    log("http ok");
  } catch (e) {
    log("http fail", String(e));
  }
}

function patchGateway() {
  try {
    var keySets = [["identify", "connect"], ["sendIdentify"], ["doIdentify"], ["identify"]];
    for (var i = 0; i < keySets.length; i++) {
      var Gw = findByProps.apply(null, keySets[i]);
      if (!Gw) continue;
      ["identify", "sendIdentify", "doIdentify", "_doIdentify", "connect"].forEach(function (fn) {
        if (typeof Gw[fn] !== "function") return;
        var u = before(fn, Gw, function (args) {
          try {
            if (!args || !args[0]) return;
            if (typeof args[0] === "object") {
              if (args[0].op === 2 || args[0].op === "2") args[0] = injectOp2(args[0]);
              else if (args[0].properties || args[0].client_properties) {
                var pr = props();
                args[0].properties = pr;
                args[0].client_properties = pr;
              }
            } else if (typeof args[0] === "string") {
              args[0] = injectPayloadString(args[0]);
            }
          } catch (_e) {}
        });
        if (u) keep(u);
        log("gw." + fn);
      });
    }
  } catch (e) {
    log("gw fail", String(e));
  }
}

function patchJson() {
  try {
    var orig = JSON.stringify;
    JSON.stringify = function (value) {
      try {
        if (value && typeof value === "object" && (value.op === 2 || value.op === "2"))
          value = injectOp2(value);
      } catch (_e) {}
      return orig.apply(this, arguments);
    };
    keep(function () {
      JSON.stringify = orig;
    });
    log("json ok");
  } catch (e) {
    log("json fail", String(e));
  }
}

function patchSessions() {
  try {
    var Dispatcher =
      findByProps("dispatch", "subscribe") ||
      findByProps("dirtyDispatch") ||
      findByStoreName("Dispatcher");
    if (!Dispatcher) return;

    function onSessions(action) {
      try {
        var sessions = (action && (action.sessions || action.sessionData)) || [];
        if (!Array.isArray(sessions)) sessions = [];
        var browsers = [];
        for (var i = 0; i < sessions.length; i++) {
          var s = sessions[i] || {};
          var ci = s.client_info || s.clientInfo || {};
          var b = ci.client || ci.browser || s.client || "?";
          var o = ci.os || s.os || "";
          browsers.push(String(b) + (o ? "/" + o : ""));
        }
        log("SESSIONS_REPLACE", sessions.length, browsers.join(", "));
        if (browsers.length)
          toast("Sessions: " + browsers.slice(0, 4).join(" · "));
      } catch (_e) {}
    }

    if (typeof Dispatcher.subscribe === "function") {
      var unsub = Dispatcher.subscribe("SESSIONS_REPLACE", onSessions);
      if (typeof unsub === "function") keep(unsub);
      log("flux subscribe");
    } else if (typeof Dispatcher.addInterceptor === "function") {
      keep(
        Dispatcher.addInterceptor(function (action) {
          if (action && action.type === "SESSIONS_REPLACE") onSessions(action);
        })
      );
      log("flux interceptor");
    }
  } catch (e) {
    log("sessions skip", String(e));
  }
}

/** drop the socket so the next IDENTIFY carries our props */
function forceReconnect() {
  try {
    STATS.reconnects++;
    var candidates = [
      findByProps("disconnect", "connect", "socket"),
      findByProps("disconnect", "connect"),
      findByProps("close", "connect"),
      findByStoreName("GatewayConnectionStore"),
      findByStoreName("GatewaySocket")
    ];
    for (var i = 0; i < candidates.length; i++) {
      var mod = candidates[i];
      if (!mod) continue;
      try {
        if (typeof mod.disconnect === "function") {
          mod.disconnect();
          log("reconnect: disconnect()");
          setTimeout(function () {
            try {
              if (typeof mod.connect === "function") mod.connect();
            } catch (_e) {}
          }, 400);
          toast("Gateway reconnect #" + STATS.reconnects);
          return true;
        }
      } catch (_e2) {}
      try {
        if (typeof mod.close === "function") {
          mod.close();
          log("reconnect: close()");
          toast("Gateway close #" + STATS.reconnects);
          return true;
        }
      } catch (_e3) {}
      try {
        if (mod.getSocket && typeof mod.getSocket === "function") {
          var sock = mod.getSocket();
          if (sock && typeof sock.close === "function") {
            sock.close();
            log("reconnect: getSocket().close()");
            toast("Socket closed #" + STATS.reconnects);
            return true;
          }
        }
      } catch (_e4) {}
    }
    log("reconnect: no gateway module — force-stop Discord");
    toast("No live socket — force-stop Discord");
    return false;
  } catch (e) {
    log("reconnect fail", String(e));
    return false;
  }
}

function openProfilePicker() {
  try {
    var options = [];
    for (var i = 0; i < ORDER.length; i++) {
      (function (key) {
        var pr = PRESETS[key];
        if (!pr) return;
        var cur = storage.profile === key;
        options.push({
          label: (cur ? "✓ " : "") + pr.label + " (" + key + ")",
          onPress: function () {
            setProfile(key);
          }
        });
      })(ORDER[i]);
    }
    var sheet = findByProps("showSimpleActionSheet");
    if (sheet && typeof sheet.showSimpleActionSheet === "function") {
      sheet.showSimpleActionSheet({
        header: { title: "VRSpoof profile" },
        options: options
      });
      return true;
    }
    toast("Active: " + (storage.profile || "vr"));
    return false;
  } catch (e) {
    log("picker", String(e));
    return false;
  }
}

function start() {
  try {
    ensure();
    patchWebSocket();
    patchXHR();
    patchFetch();
    patchSuper();
    patchHttp();
    patchGateway();
    patchJson();
    patchSessions();

    var p = PRESETS[storage.profile] || PRESETS.vr;
    log("1.9.0 start", p.label, p.browser, p.os);
    toast("VRSpoof 1.9.0 · " + p.label);

    /* reconnect so IDENTIFY runs under our patches */
    setTimeout(function () {
      try {
        forceReconnect();
      } catch (_e) {}
    }, 1200);

    if (storage.pickerOnStart === true) {
      setTimeout(function () {
        try {
          openProfilePicker();
        } catch (_e) {}
      }, 800);
    }
  } catch (e) {
    log("start error", String(e));
    try {
      toast("VRSpoof 1.9.0 loaded");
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
    log("stop id=" + STATS.identifies + " hdr=" + STATS.headers + " super=" + STATS.superCalls);
  } catch (e) {
    log("stop error", String(e));
  }
}

function getReact() {
  try {
    if (metro.common && metro.common.React) return metro.common.React;
  } catch (_e) {}
  try {
    var r = findByProps("useState", "useEffect", "createElement");
    if (r && r.createElement) return r;
  } catch (_e2) {}
  return null;
}
function getRN() {
  try {
    if (metro.common && metro.common.ReactNative) return metro.common.ReactNative;
  } catch (_e) {}
  try {
    return findByProps("View", "Text", "ScrollView", "TouchableOpacity");
  } catch (_e2) {}
  return null;
}
function getForms() {
  try {
    if (__api.ui && __api.ui.components && __api.ui.components.Forms) return __api.ui.components.Forms;
  } catch (_e) {}
  try {
    return findByProps("FormSection", "FormRow") || findByProps("FormRow", "FormSwitch");
  } catch (_e2) {}
  return null;
}

function SettingsUI() {
  var React = getReact();
  var RN = getRN();
  var Forms = getForms();
  try {
    if (__api.storage && typeof __api.storage.useProxy === "function")
      __api.storage.useProxy(storage);
  } catch (_e) {}
  ensure();
  var cur = storage.profile || "vr";

  if (React && Forms && Forms.FormRow) {
    try {
      var kids = [];
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "VRSpoof 1.9.0",
          subLabel:
            "Active: " +
            ((PRESETS[cur] && PRESETS[cur].label) || cur) +
            " · ID " +
            STATS.identifies +
            " · hdr " +
            STATS.headers +
            " · super " +
            STATS.superCalls
        })
      );
      if (Forms.FormDivider) kids.push(React.createElement(Forms.FormDivider, null));
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "Force reconnect",
          subLabel: "Drop gateway so IDENTIFY re-sends",
          onPress: function () {
            forceReconnect();
          }
        })
      );
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "Open profile picker",
          onPress: function () {
            openProfilePicker();
          }
        })
      );
      if (Forms.FormDivider) kids.push(React.createElement(Forms.FormDivider, null));
      for (var i = 0; i < ORDER.length; i++) {
        (function (key) {
          var pr = PRESETS[key];
          if (!pr) return;
          kids.push(
            React.createElement(Forms.FormRow, {
              label: pr.label + (cur === key ? "  ✓" : ""),
              subLabel: key + " · " + pr.browser + " / " + pr.os,
              onPress: function () {
                setProfile(key);
              }
            })
          );
        })(ORDER[i]);
      }
      if (Forms.FormSection)
        return React.createElement(Forms.FormSection, { title: "Device spoof" }, kids);
      return React.createElement(React.Fragment || "div", null, kids);
    } catch (e) {
      log("forms fail", String(e));
    }
  }

  if (React && RN && RN.ScrollView && RN.Text) {
    try {
      var rows = [];
      var Touch = RN.TouchableOpacity || RN.Pressable || RN.View;
      rows.push(
        React.createElement(
          RN.Text,
          { key: "h", style: { color: "#fff", fontSize: 18, fontWeight: "700", margin: 16 } },
          "VRSpoof 1.9.0 — " + ((PRESETS[cur] && PRESETS[cur].label) || cur)
        )
      );
      rows.push(
        React.createElement(
          RN.Text,
          { key: "s", style: { color: "#888", marginHorizontal: 16, marginBottom: 8 } },
          "ID " +
            STATS.identifies +
            " · hdr " +
            STATS.headers +
            " · super " +
            STATS.superCalls +
            " · rc " +
            STATS.reconnects
        )
      );
      rows.push(
        React.createElement(
          Touch,
          {
            key: "rc",
            onPress: function () {
              forceReconnect();
            },
            style: {
              padding: 14,
              backgroundColor: "#ED4245",
              marginHorizontal: 16,
              borderRadius: 8,
              marginBottom: 8
            }
          },
          React.createElement(
            RN.Text,
            { style: { color: "#fff", textAlign: "center", fontWeight: "600" } },
            "Force reconnect"
          )
        )
      );
      rows.push(
        React.createElement(
          Touch,
          {
            key: "pick",
            onPress: function () {
              openProfilePicker();
            },
            style: {
              padding: 14,
              backgroundColor: "#5865F2",
              marginHorizontal: 16,
              borderRadius: 8,
              marginBottom: 12
            }
          },
          React.createElement(
            RN.Text,
            { style: { color: "#fff", textAlign: "center", fontWeight: "600" } },
            "Open profile picker"
          )
        )
      );
      for (var j = 0; j < ORDER.length; j++) {
        (function (key) {
          var pr = PRESETS[key];
          if (!pr) return;
          rows.push(
            React.createElement(
              Touch,
              {
                key: key,
                onPress: function () {
                  setProfile(key);
                },
                style: {
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: "#333"
                }
              },
              React.createElement(
                RN.Text,
                { style: { color: cur === key ? "#5865F2" : "#fff", fontSize: 16 } },
                (cur === key ? "✓ " : "") + pr.label
              ),
              React.createElement(
                RN.Text,
                { style: { color: "#888", fontSize: 12 } },
                key + " · " + pr.browser
              )
            )
          );
        })(ORDER[j]);
      }
      return React.createElement(RN.ScrollView, { style: { flex: 1 } }, rows);
    } catch (e) {
      log("rn fail", String(e));
    }
  }

  if (React) {
    try {
      return React.createElement(
        "div",
        null,
        "VRSpoof 1.9.0 · " + cur + " · ID " + STATS.identifies
      );
    } catch (_e) {}
  }
  return null;
}

var plugin = {
  onLoad: start,
  onUnload: stop,
  start: start,
  stop: stop,
  settings: SettingsUI,
  SettingsComponent: SettingsUI
};
plugin.default = plugin;
try {
  if (typeof module !== "undefined" && module.exports) module.exports = plugin;
} catch (_e) {}
