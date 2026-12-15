/**
 * Spoofer 2.1.0 by sy
 * Endcord / Revenge / Bunny / Vendetta (RN).
 * NativeWebSocketModule + metro WS + GatewayConnectionStore IDENTIFY inject.
 * Settings: Vendetta Forms pattern (same as working community plugins).
 * No static imports.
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
    storage = __api.storage.createStorage("spoofer.json");
} catch (_e2) {}
if (!storage) storage = { profile: "vr", buildNumber: 0, locale: "en-US" };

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
function log() {
  try {
    var a = ["[Spoofer]"];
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

var STATS = { identifies: 0, headers: 0, superCalls: 0, nativeHits: 0, gwHits: 0 };
var unpatches = [];
function keep(u) {
  if (typeof u === "function") unpatches.push(u);
}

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
  try {
    storage.lastIdentify = pr.browser + "/" + pr.os;
  } catch (_e) {}
  log("IDENTIFY #" + STATS.identifies, pr.browser, pr.os, pr.device || "-");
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

function injectLoose(arg0, arg1) {
  if (arg0 === 2 || arg0 === "2") {
    if (arg1 && typeof arg1 === "object") {
      var pr = props();
      arg1.properties = pr;
      arg1.client_properties = pr;
      STATS.identifies++;
      STATS.gwHits++;
      log("IDENTIFY loose #" + STATS.identifies, pr.browser);
      return [arg0, arg1];
    }
  }
  if (arg0 && typeof arg0 === "object") {
    if (arg0.op === 2 || arg0.op === "2") return [injectOp2(arg0), arg1];
    if (arg0.properties || arg0.client_properties) {
      var pr2 = props();
      arg0.properties = pr2;
      arg0.client_properties = pr2;
      STATS.identifies++;
    }
  }
  if (typeof arg0 === "string") return [injectPayloadString(arg0), arg1];
  return [arg0, arg1];
}

function setProfile(key) {
  try {
    if (!PRESETS[key]) return;
    storage.profile = key;
    toast("Spoofer → " + PRESETS[key].label);
    log("profile", key);
    setTimeout(function () {
      try {
        forceReconnect();
      } catch (_e) {}
    }, 300);
  } catch (_e2) {}
}

function patchNativeWebSocketModule() {
  try {
    var NativeModules = null;
    try {
      if (metro.common && metro.common.ReactNative)
        NativeModules = metro.common.ReactNative.NativeModules;
    } catch (_e) {}
    try {
      if (!NativeModules) {
        var RN = findByProps("NativeModules", "Platform");
        if (RN) NativeModules = RN.NativeModules;
      }
    } catch (_e2) {}
    try {
      if (!NativeModules && typeof globalThis !== "undefined" && globalThis.nativeModuleProxy)
        NativeModules = globalThis.nativeModuleProxy;
    } catch (_e3) {}
    if (!NativeModules) {
      log("native: NativeModules missing");
      return false;
    }
    var names = ["WebSocketModule", "NativeWebSocketModule", "WebsocketModule"];
    var hit = false;
    for (var i = 0; i < names.length; i++) {
      var mod = NativeModules[names[i]];
      if (!mod || typeof mod.send !== "function") continue;
      (function (name, m) {
        var orig = m.send.bind(m);
        m.send = function (id, data) {
          try {
            if (typeof data === "string") {
              var next = injectPayloadString(data);
              if (next !== data) STATS.nativeHits++;
              data = next;
            }
          } catch (_e) {}
          return orig(id, data);
        };
        keep(function () {
          try {
            m.send = orig;
          } catch (_e) {}
        });
        hit = true;
        log("native." + name + ".send");
      })(names[i], mod);
    }
    return hit;
  } catch (e) {
    log("native fail", String(e));
    return false;
  }
}

function patchMetroWebSocketClass() {
  try {
    var WS =
      findByProps("OPEN", "CLOSING", "CONNECTING") ||
      findByProps("OPEN", "CLOSED", "CONNECTING");
    if (!WS && typeof WebSocket !== "undefined") WS = WebSocket;
    if (!WS || !WS.prototype || typeof WS.prototype.send !== "function") {
      log("metroWS: not found");
      return false;
    }
    var orig = WS.prototype.send;
    WS.prototype.send = function (data) {
      try {
        if (typeof data === "string") data = injectPayloadString(data);
        else if (data && typeof data === "object" && (data.op === 2 || data.op === "2"))
          data = injectOp2(data);
      } catch (_e) {}
      return orig.apply(this, arguments);
    };
    keep(function () {
      WS.prototype.send = orig;
    });
    log("metroWS.prototype.send");
    return true;
  } catch (e) {
    log("metroWS fail", String(e));
    return false;
  }
}

function patchGlobalWebSocket() {
  try {
    if (typeof WebSocket === "undefined" || !WebSocket.prototype) return false;
    var orig = WebSocket.prototype.send;
    if (typeof orig !== "function") return false;
    WebSocket.prototype.send = function (data) {
      try {
        if (typeof data === "string") data = injectPayloadString(data);
        else if (data && typeof data === "object" && (data.op === 2 || data.op === "2"))
          data = injectOp2(data);
      } catch (_e) {}
      return orig.apply(this, arguments);
    };
    keep(function () {
      WebSocket.prototype.send = orig;
    });
    log("global WebSocket.prototype.send");
    return true;
  } catch (e) {
    return false;
  }
}

function afterWrapGetSocket(store) {
  try {
    var orig = store.getSocket.bind(store);
    store.getSocket = function () {
      var sock = orig.apply(this, arguments);
      try {
        if (sock && typeof sock.send === "function" && !sock.__spoofer) {
          var osend = sock.send.bind(sock);
          sock.send = function (a, b) {
            try {
              var pair = injectLoose(a, b);
              a = pair[0];
              b = pair[1];
            } catch (_e) {}
            if (b !== undefined) return osend(a, b);
            return osend(a);
          };
          sock.__spoofer = true;
        }
      } catch (_e2) {}
      return sock;
    };
    return function () {
      store.getSocket = orig;
    };
  } catch (e) {
    return null;
  }
}

function patchGatewaySocket() {
  try {
    var store =
      findByStoreName("GatewayConnectionStore") ||
      findByProps("getSocket", "isConnected") ||
      findByProps("getSocket", "disconnect");
    if (!store) {
      log("gwStore: not found");
      return false;
    }
    if (typeof store.getSocket === "function") {
      var u = afterWrapGetSocket(store);
      if (u) keep(u);
    }
    ["send", "sendIdentify", "identify"].forEach(function (fn) {
      if (typeof store[fn] !== "function") return;
      var u2 = before(fn, store, function (args) {
        try {
          if (!args) return;
          var pair = injectLoose(args[0], args[1]);
          args[0] = pair[0];
          if (pair[1] !== undefined) args[1] = pair[1];
        } catch (_e) {}
      });
      if (u2) keep(u2);
      log("gwStore." + fn);
    });
    return true;
  } catch (e) {
    log("gwStore fail", String(e));
    return false;
  }
}

function patchSuper() {
  var tries = [
    ["getSuperProperties", "getSuperPropertiesBase64"],
    ["getSuperProperties"],
    ["getClientProperties"],
    ["getEncodedSuperProperties"]
  ];
  for (var i = 0; i < tries.length; i++) {
    try {
      var mod = findByProps.apply(null, tries[i]);
      if (!mod) continue;
      ["getSuperProperties", "getClientProperties"].forEach(function (fn) {
        if (typeof mod[fn] !== "function") return;
        var orig = mod[fn];
        mod[fn] = function () {
          STATS.superCalls++;
          return props();
        };
        keep(function () {
          try {
            mod[fn] = orig;
          } catch (_e) {}
        });
        var u = instead(fn, mod, function () {
          STATS.superCalls++;
          return props();
        });
        if (u) keep(u);
        log("super." + fn);
      });
      ["getSuperPropertiesBase64", "getEncodedSuperProperties"].forEach(function (fn) {
        if (typeof mod[fn] !== "function") return;
        var orig = mod[fn];
        mod[fn] = function () {
          STATS.superCalls++;
          return b64(props());
        };
        keep(function () {
          try {
            mod[fn] = orig;
          } catch (_e) {}
        });
        log("super." + fn);
      });
    } catch (e) {
      log("super skip", String(e));
    }
  }
}

function patchHttp() {
  try {
    var Http =
      findByProps("get", "post", "put", "patch", "del") ||
      findByProps("get", "post", "put");
    if (!Http) return;
    ["get", "post", "put", "patch", "del", "delete"].forEach(function (m) {
      if (typeof Http[m] !== "function") return;
      var u = before(m, Http, function (args) {
        try {
          if (!args || !args.length) return;
          var pr = props();
          var xsp = b64(pr);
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
          if (pr.browser_user_agent) h["User-Agent"] = pr.browser_user_agent;
          h["X-Discord-Locale"] = pr.system_locale || "en-US";
          args[optIdx].headers = h;
          STATS.headers++;
        } catch (_e) {}
      });
      if (u) keep(u);
    });
    log("http");
  } catch (e) {
    log("http fail", String(e));
  }
}

function patchXHR() {
  try {
    var XHR = typeof XMLHttpRequest !== "undefined" ? XMLHttpRequest : null;
    if (!XHR || !XHR.prototype) return;
    var origSet = XHR.prototype.setRequestHeader;
    var origSend = XHR.prototype.send;
    XHR.prototype.setRequestHeader = function (name, value) {
      try {
        var lower = String(name || "").toLowerCase();
        if (lower === "x-super-properties") {
          value = b64(props());
          STATS.headers++;
        } else if (lower === "user-agent") {
          var ua = props().browser_user_agent;
          if (ua) value = ua;
        }
      } catch (_e) {}
      return origSet.apply(this, arguments);
    };
    XHR.prototype.send = function () {
      try {
        var pr = props();
        try {
          origSet.call(this, "X-Super-Properties", b64(pr));
        } catch (_e) {}
        if (pr.browser_user_agent) {
          try {
            origSet.call(this, "User-Agent", pr.browser_user_agent);
          } catch (_e2) {}
        }
      } catch (_e3) {}
      return origSend.apply(this, arguments);
    };
    keep(function () {
      XHR.prototype.setRequestHeader = origSet;
      XHR.prototype.send = origSend;
    });
    log("xhr");
  } catch (e) {
    log("xhr fail", String(e));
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
    log("json");
  } catch (e) {
    log("json fail", String(e));
  }
}

function patchSessions() {
  try {
    var Dispatcher = findByProps("dispatch", "subscribe") || findByProps("dirtyDispatch");
    if (!Dispatcher || typeof Dispatcher.subscribe !== "function") return;
    function onSessions(action) {
      try {
        var sessions = (action && (action.sessions || action.sessionData)) || [];
        if (!Array.isArray(sessions)) sessions = [];
        var bits = [];
        for (var i = 0; i < sessions.length; i++) {
          var s = sessions[i] || {};
          var ci = s.client_info || s.clientInfo || {};
          bits.push(
            String(ci.client || ci.browser || s.client || "?") +
              "/" +
              String(ci.os || s.os || "")
          );
        }
        log("SESSIONS", bits.join(", "));
        if (bits.length) toast("Sessions: " + bits.slice(0, 3).join(" · "));
      } catch (_e) {}
    }
    var unsub = Dispatcher.subscribe("SESSIONS_REPLACE", onSessions);
    if (typeof unsub === "function") keep(unsub);
    log("flux");
  } catch (e) {
    log("sessions skip", String(e));
  }
}

function forceReconnect() {
  try {
    var store =
      findByStoreName("GatewayConnectionStore") ||
      findByProps("getSocket", "disconnect") ||
      findByProps("disconnect", "connect");
    if (store && typeof store.disconnect === "function") {
      store.disconnect();
      log("disconnect()");
      setTimeout(function () {
        try {
          if (typeof store.connect === "function") store.connect();
        } catch (_e) {}
      }, 500);
      toast("Gateway reconnect");
      return true;
    }
    if (store && typeof store.getSocket === "function") {
      var sock = store.getSocket();
      if (sock && typeof sock.close === "function") {
        sock.close();
        toast("Socket closed — wait reconnect");
        return true;
      }
    }
    toast("Force-stop Endcord to apply spoof");
    return false;
  } catch (e) {
    log("reconnect fail", String(e));
    toast("Force-stop Endcord to apply spoof");
    return false;
  }
}

function openProfilePicker() {
  try {
    ensure();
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
        header: {
          title: "Spoofer — pick device (" + (storage.profile || "vr") + ")"
        },
        options: options
      });
      return true;
    }
    toast("Active: " + ((PRESETS[storage.profile] && PRESETS[storage.profile].label) || storage.profile));
    return false;
  } catch (e) {
    log("picker", String(e));
    return false;
  }
}

function start() {
  try {
    ensure();
    var n = patchNativeWebSocketModule();
    var m = patchMetroWebSocketClass();
    var g = patchGlobalWebSocket();
    patchGatewaySocket();
    patchSuper();
    patchHttp();
    patchXHR();
    patchJson();
    patchSessions();

    var p = PRESETS[storage.profile] || PRESETS.vr;
    log("2.1.0 start", p.label, "native=" + n, "metroWS=" + m, "globalWS=" + g);
    toast("Spoofer 2.1.0 · " + p.label);

    setTimeout(function () {
      try {
        openProfilePicker();
      } catch (_e) {}
    }, 700);

    setTimeout(function () {
      try {
        forceReconnect();
      } catch (_e) {}
    }, 1500);

    setTimeout(function () {
      if (STATS.identifies === 0) {
        toast("No IDENTIFY yet — force-stop Endcord once");
      } else {
        toast("IDENTIFY x" + STATS.identifies + " · " + (storage.lastIdentify || ""));
      }
    }, 5000);
  } catch (e) {
    log("start error", String(e));
    try {
      toast("Spoofer 2.1.0 loaded");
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
    log("stop id=" + STATS.identifies + " native=" + STATS.nativeHits);
  } catch (e) {
    log("stop error", String(e));
  }
}

/* ---- Vendetta settings (Forms + RN ScrollView, never null) ---- */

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
  /* Vendetta path used by working community plugins */
  try {
    if (__api.ui && __api.ui.components && __api.ui.components.Forms)
      return __api.ui.components.Forms;
  } catch (_e) {}
  try {
    return findByProps("FormSection", "FormRow") || findByProps("FormRow", "FormSwitch");
  } catch (_e2) {}
  return null;
}

function Settings() {
  var React = getReact();
  var RN = getRN();
  var Forms = getForms();

  try {
    if (__api.storage && typeof __api.storage.useProxy === "function")
      __api.storage.useProxy(storage);
  } catch (_e) {}

  ensure();
  var cur = storage.profile || "vr";
  var label = (PRESETS[cur] && PRESETS[cur].label) || cur;

  /* Path 1: Vendetta Forms (same as nexpid / CustomRpc community plugins) */
  if (React && Forms && Forms.FormRow) {
    try {
      var kids = [];
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "Spoofer 2.1.0",
          subLabel: "Active: " + label + " · ID " + STATS.identifies + " · native " + STATS.nativeHits
        })
      );
      if (Forms.FormDivider) kids.push(React.createElement(Forms.FormDivider, null));
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "Pick device (sheet)",
          subLabel: "Opens ActionSheet with all profiles",
          onPress: function () {
            openProfilePicker();
          }
        })
      );
      kids.push(
        React.createElement(Forms.FormRow, {
          label: "Force reconnect",
          subLabel: "Drop gateway so IDENTIFY runs again",
          onPress: function () {
            forceReconnect();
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
      log("forms settings fail", String(e));
    }
  }

  /* Path 2: React Native ScrollView — always visible */
  if (React && RN && RN.ScrollView && RN.Text) {
    try {
      var rows = [];
      var Touch = RN.TouchableOpacity || RN.Pressable || RN.View;
      rows.push(
        React.createElement(
          RN.Text,
          {
            key: "h",
            style: { color: "#fff", fontSize: 18, fontWeight: "700", margin: 16 }
          },
          "Spoofer 2.1.0 — " + label
        )
      );
      rows.push(
        React.createElement(
          RN.Text,
          {
            key: "s",
            style: { color: "#888", marginHorizontal: 16, marginBottom: 8 }
          },
          "ID " +
            STATS.identifies +
            " · native " +
            STATS.nativeHits +
            " · super " +
            STATS.superCalls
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
              marginBottom: 8
            }
          },
          React.createElement(
            RN.Text,
            { style: { color: "#fff", textAlign: "center", fontWeight: "600" } },
            "Pick device"
          )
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
              marginBottom: 12
            }
          },
          React.createElement(
            RN.Text,
            { style: { color: "#fff", textAlign: "center", fontWeight: "600" } },
            "Force reconnect"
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
                {
                  style: {
                    color: cur === key ? "#5865F2" : "#fff",
                    fontSize: 16
                  }
                },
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
      log("rn settings fail", String(e));
    }
  }

  /* Path 3: open sheet + minimal element so wrench is not blank */
  try {
    openProfilePicker();
  } catch (_e) {}
  if (React) {
    try {
      return React.createElement(
        "div",
        null,
        "Spoofer 2.1.0 · " + label + " — use ActionSheet"
      );
    } catch (_e2) {}
  }
  /* last resort: return a function that still opens the sheet next frame */
  return null;
}

/* Vendetta / Revenge export shape (nexpid pattern: settings = Component) */
var plugin = {
  onLoad: start,
  onUnload: stop,
  start: start,
  stop: stop,
  settings: Settings,
  SettingsComponent: Settings
};
plugin.default = plugin;

try {
  if (typeof module !== "undefined" && module.exports) module.exports = plugin;
} catch (_e) {}
