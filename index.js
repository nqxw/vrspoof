(()=>{
/**
 * Spoofer 3.1.0 by sy — Endcord only.
 * Loader: vendetta=>{return ${this}} → must return { onLoad, onUnload, settings }.
 * findByProps is stack-filtered on Endcord: resolve modules once in onLoad, cache them.
 */

var storage = vendetta.plugin.storage;
var logger = vendetta.logger;
var patcher = vendetta.patcher;
var metro = vendetta.metro;
var ui = vendetta.ui || {};

function log() {
  try {
    var a = ["[Spoofer]"];
    for (var i = 0; i < arguments.length; i++) a.push(arguments[i]);
    if (logger && logger.log) logger.log.apply(logger, a);
  } catch (_e) {}
}
function toast(msg) {
  try {
    if (ui.toasts && ui.toasts.showToast) ui.toasts.showToast(String(msg));
  } catch (_e) {}
  log("toast:", msg);
}

/* stack-safe: call findByProps only from stable helpers at load */
function fbp() {
  try {
    if (metro.findByProps) return metro.findByProps.apply(metro, arguments);
  } catch (_e) {}
  return null;
}
function fbs(name) {
  try {
    if (metro.findByStoreName) return metro.findByStoreName(name);
  } catch (_e) {}
  return null;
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
  "vr", "quest", "quest3", "quest2",
  "mobile", "android", "ios",
  "desktop", "windows", "macos", "web",
  "console", "xbox", "playstation"
];

var STATS = { identifies: 0, nativeHits: 0, superCalls: 0, headers: 0 };
var unpatches = [];
var M = {
  React: null,
  RN: null,
  Forms: null,
  GatewayStore: null,
  SuperProps: null,
  Http: null,
  ActionSheet: null,
  Dispatcher: null,
  WSClass: null,
  NativeWS: null
};

function keep(u) {
  if (typeof u === "function") unpatches.push(u);
}

function ensure() {
  try {
    if (typeof storage.profile !== "string" || !PRESETS[storage.profile])
      storage.profile = "vr";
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
  log("IDENTIFY #" + STATS.identifies, pr.browser, pr.os);
  return out;
}

function injectStr(str) {
  if (typeof str !== "string" || str.length < 8) return str;
  if (str.indexOf('"op":2') === -1 && str.indexOf('"op": 2') === -1) return str;
  try {
    var parsed = JSON.parse(str);
    var fixed = injectOp2(parsed);
    if (fixed !== parsed) return JSON.stringify(fixed);
  } catch (_e) {}
  return str;
}

function injectLoose(a0, a1) {
  if (a0 === 2 || a0 === "2") {
    if (a1 && typeof a1 === "object") {
      var pr = props();
      a1.properties = pr;
      a1.client_properties = pr;
      STATS.identifies++;
      log("IDENTIFY loose #" + STATS.identifies, pr.browser);
      return [a0, a1];
    }
  }
  if (a0 && typeof a0 === "object") {
    if (a0.op === 2 || a0.op === "2") return [injectOp2(a0), a1];
    if (a0.properties || a0.client_properties) {
      var pr2 = props();
      a0.properties = pr2;
      a0.client_properties = pr2;
      STATS.identifies++;
    }
  }
  if (typeof a0 === "string") return [injectStr(a0), a1];
  return [a0, a1];
}

function setProfile(key) {
  if (!PRESETS[key]) return;
  try {
    storage.profile = key;
  } catch (_e) {}
  toast("Spoofer → " + PRESETS[key].label);
  setTimeout(function () {
    forceReconnect();
  }, 400);
}

function resolveModules() {
  /* all findByProps from one call site — stack filter stable */
  try {
    M.React =
      (metro.common && metro.common.React) ||
      fbp("useState", "useEffect", "createElement");
  } catch (_e) {}
  try {
    M.RN =
      (ui.components && ui.components.General) ||
      (metro.common && metro.common.ReactNative) ||
      fbp("View", "Text", "ScrollView");
  } catch (_e2) {}
  try {
    M.Forms =
      (ui.components && ui.components.Forms) ||
      fbp("FormSection", "FormRow") ||
      fbp("FormRow", "FormSwitch");
  } catch (_e3) {}
  try {
    M.GatewayStore =
      fbs("GatewayConnectionStore") ||
      fbp("getSocket", "isConnected") ||
      fbp("getSocket", "disconnect");
  } catch (_e4) {}
  try {
    M.SuperProps =
      fbp("getSuperProperties", "getSuperPropertiesBase64") ||
      fbp("getSuperProperties") ||
      fbp("getClientProperties");
  } catch (_e5) {}
  try {
    M.Http = fbp("get", "post", "put", "patch", "del") || fbp("get", "post", "put");
  } catch (_e6) {}
  try {
    M.ActionSheet = fbp("showSimpleActionSheet");
  } catch (_e7) {}
  try {
    M.Dispatcher =
      (metro.common && metro.common.FluxDispatcher) ||
      fbp("dispatch", "subscribe") ||
      fbp("dirtyDispatch");
  } catch (_e8) {}
  try {
    M.WSClass =
      fbp("OPEN", "CLOSING", "CONNECTING") ||
      fbp("OPEN", "CLOSED", "CONNECTING");
  } catch (_e9) {}
  try {
    var NM = null;
    if (M.RN && M.RN.NativeModules) NM = M.RN.NativeModules;
    if (!NM) {
      var rn = fbp("NativeModules", "Platform");
      if (rn) NM = rn.NativeModules;
    }
    if (NM) {
      M.NativeWS =
        NM.WebSocketModule ||
        NM.NativeWebSocketModule ||
        NM.WebsocketModule ||
        null;
    }
  } catch (_e10) {}

  log(
    "mods",
    "R=" + !!M.React,
    "RN=" + !!M.RN,
    "F=" + !!M.Forms,
    "GW=" + !!M.GatewayStore,
    "SP=" + !!M.SuperProps,
    "HTTP=" + !!M.Http,
    "AS=" + !!M.ActionSheet,
    "WS=" + !!M.WSClass,
    "NWS=" + !!M.NativeWS
  );
}

function patchNative() {
  if (!M.NativeWS || typeof M.NativeWS.send !== "function") return false;
  var orig = M.NativeWS.send.bind(M.NativeWS);
  M.NativeWS.send = function (id, data) {
    try {
      if (typeof data === "string") {
        var next = injectStr(data);
        if (next !== data) STATS.nativeHits++;
        data = next;
      }
    } catch (_e) {}
    return orig(id, data);
  };
  keep(function () {
    try {
      M.NativeWS.send = orig;
    } catch (_e) {}
  });
  log("patched NativeWS.send");
  return true;
}

function patchWSProto(WS) {
  if (!WS || !WS.prototype || typeof WS.prototype.send !== "function") return false;
  var orig = WS.prototype.send;
  WS.prototype.send = function (data) {
    try {
      if (typeof data === "string") data = injectStr(data);
      else if (data && typeof data === "object" && (data.op === 2 || data.op === "2"))
        data = injectOp2(data);
    } catch (_e) {}
    return orig.apply(this, arguments);
  };
  keep(function () {
    WS.prototype.send = orig;
  });
  return true;
}

function patchGateway() {
  var store = M.GatewayStore;
  if (!store) return false;
  if (typeof store.getSocket === "function") {
    var orig = store.getSocket.bind(store);
    store.getSocket = function () {
      var sock = orig.apply(this, arguments);
      try {
        if (sock && typeof sock.send === "function" && !sock.__spoofer) {
          var os = sock.send.bind(sock);
          sock.send = function (a, b) {
            try {
              var pair = injectLoose(a, b);
              a = pair[0];
              b = pair[1];
            } catch (_e) {}
            if (b !== undefined) return os(a, b);
            return os(a);
          };
          sock.__spoofer = true;
        }
      } catch (_e2) {}
      return sock;
    };
    keep(function () {
      store.getSocket = orig;
    });
  }
  ["send", "sendIdentify", "identify"].forEach(function (fn) {
    if (typeof store[fn] !== "function") return;
    try {
      var u = patcher.before(fn, store, function (args) {
        try {
          if (!args) return;
          var pair = injectLoose(args[0], args[1]);
          args[0] = pair[0];
          if (pair[1] !== undefined) args[1] = pair[1];
        } catch (_e) {}
      });
      if (u) keep(u);
    } catch (_e2) {}
  });
  log("patched GatewayStore");
  return true;
}

function patchSuper() {
  var mod = M.SuperProps;
  if (!mod) return;
  if (typeof mod.getSuperProperties === "function") {
    var o1 = mod.getSuperProperties;
    mod.getSuperProperties = function () {
      STATS.superCalls++;
      return props();
    };
    keep(function () {
      mod.getSuperProperties = o1;
    });
  }
  if (typeof mod.getSuperPropertiesBase64 === "function") {
    var o2 = mod.getSuperPropertiesBase64;
    mod.getSuperPropertiesBase64 = function () {
      STATS.superCalls++;
      return b64(props());
    };
    keep(function () {
      mod.getSuperPropertiesBase64 = o2;
    });
  }
  if (typeof mod.getClientProperties === "function") {
    var o3 = mod.getClientProperties;
    mod.getClientProperties = function () {
      STATS.superCalls++;
      return props();
    };
    keep(function () {
      mod.getClientProperties = o3;
    });
  }
  log("patched SuperProps");
}

function patchHttp() {
  var Http = M.Http;
  if (!Http) return;
  ["get", "post", "put", "patch", "del", "delete"].forEach(function (m) {
    if (typeof Http[m] !== "function") return;
    try {
      var u = patcher.before(m, Http, function (args) {
        try {
          if (!args || !args.length) return;
          var pr = props();
          var optIdx = typeof args[0] === "string" ? 1 : 0;
          if (!args[optIdx] || typeof args[optIdx] !== "object") {
            if (optIdx === 1) args[1] = { headers: {} };
            else return;
          }
          var h = {};
          var old = args[optIdx].headers || {};
          var k;
          for (k in old) if (Object.prototype.hasOwnProperty.call(old, k)) h[k] = old[k];
          h["X-Super-Properties"] = b64(pr);
          if (pr.browser_user_agent) h["User-Agent"] = pr.browser_user_agent;
          h["X-Discord-Locale"] = pr.system_locale || "en-US";
          args[optIdx].headers = h;
          STATS.headers++;
        } catch (_e) {}
      });
      if (u) keep(u);
    } catch (_e2) {}
  });
  log("patched Http");
}

function patchJson() {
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
  log("patched JSON.stringify");
}

function patchSessions() {
  var Dispatcher = M.Dispatcher;
  if (!Dispatcher || typeof Dispatcher.subscribe !== "function") return;
  try {
    var unsub = Dispatcher.subscribe("SESSIONS_REPLACE", function (action) {
      try {
        var sessions = (action && (action.sessions || action.sessionData)) || [];
        if (!Array.isArray(sessions)) sessions = [];
        var bits = [];
        for (var i = 0; i < sessions.length; i++) {
          var s = sessions[i] || {};
          var ci = s.client_info || s.clientInfo || {};
          bits.push(
            String(ci.client || ci.browser || "?") + "/" + String(ci.os || "")
          );
        }
        if (bits.length) toast("Sessions: " + bits.slice(0, 3).join(" · "));
        log("SESSIONS", bits.join(", "));
      } catch (_e) {}
    });
    if (typeof unsub === "function") keep(unsub);
  } catch (_e2) {}
}

function forceReconnect() {
  try {
    var store = M.GatewayStore;
    if (store && typeof store.disconnect === "function") {
      store.disconnect();
      setTimeout(function () {
        try {
          if (typeof store.connect === "function") store.connect();
        } catch (_e) {}
      }, 600);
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
    toast("Force-stop Endcord once to apply");
    return false;
  } catch (e) {
    toast("Force-stop Endcord once to apply");
    return false;
  }
}

function openPicker() {
  ensure();
  var options = [];
  for (var i = 0; i < ORDER.length; i++) {
    (function (key) {
      var pr = PRESETS[key];
      if (!pr) return;
      options.push({
        label: (storage.profile === key ? "✓ " : "") + pr.label + " (" + key + ")",
        onPress: function () {
          setProfile(key);
        }
      });
    })(ORDER[i]);
  }
  try {
    if (M.ActionSheet && M.ActionSheet.showSimpleActionSheet) {
      M.ActionSheet.showSimpleActionSheet({
        header: { title: "Spoofer — " + (storage.profile || "vr") },
        options: options
      });
      return true;
    }
  } catch (e) {
    log("sheet fail", String(e));
  }
  toast("Active: " + ((PRESETS[storage.profile] && PRESETS[storage.profile].label) || storage.profile));
  return false;
}

function onLoad() {
  try {
    ensure();
    resolveModules();
    var n = patchNative();
    var m = patchWSProto(M.WSClass);
    var g = false;
    try {
      if (typeof WebSocket !== "undefined") g = patchWSProto(WebSocket);
    } catch (_e) {}
    patchGateway();
    patchSuper();
    patchHttp();
    patchJson();
    patchSessions();
    var p = PRESETS[storage.profile] || PRESETS.vr;
    log("3.1.0 onLoad", p.label, "native=" + n, "metroWS=" + m, "globalWS=" + g);
    toast("Spoofer 3.1.0 · " + p.label);
    setTimeout(function () {
      openPicker();
    }, 700);
    setTimeout(function () {
      forceReconnect();
    }, 1600);
    setTimeout(function () {
      if (STATS.identifies === 0)
        toast("No IDENTIFY yet — force-stop Endcord once");
      else toast("IDENTIFY x" + STATS.identifies + " · " + (storage.lastIdentify || ""));
    }, 5500);
  } catch (e) {
    log("onLoad error", String(e && e.message ? e.message : e));
    try {
      toast("Spoofer 3.1.0 loaded (partial)");
    } catch (_e) {}
  }
}

function onUnload() {
  for (var i = 0; i < unpatches.length; i++) {
    try {
      unpatches[i]();
    } catch (_e) {}
  }
  unpatches.length = 0;
  log("onUnload id=" + STATS.identifies + " native=" + STATS.nativeHits);
}

function Settings() {
  /* re-resolve React/Forms if needed (settings can open after load) */
  if (!M.React) {
    try {
      M.React =
        (metro.common && metro.common.React) ||
        fbp("useState", "useEffect", "createElement");
    } catch (_e) {}
  }
  if (!M.RN) {
    try {
      M.RN =
        (ui.components && ui.components.General) ||
        (metro.common && metro.common.ReactNative) ||
        fbp("View", "Text", "ScrollView");
    } catch (_e2) {}
  }
  if (!M.Forms) {
    try {
      M.Forms =
        (ui.components && ui.components.Forms) ||
        fbp("FormSection", "FormRow");
    } catch (_e3) {}
  }
  if (!M.ActionSheet) {
    try {
      M.ActionSheet = fbp("showSimpleActionSheet");
    } catch (_e4) {}
  }

  try {
    if (vendetta.storage && vendetta.storage.useProxy)
      vendetta.storage.useProxy(storage);
  } catch (_e) {}

  ensure();
  var React = M.React;
  var RN = M.RN;
  var Forms = M.Forms;
  var cur = storage.profile || "vr";
  var label = (PRESETS[cur] && PRESETS[cur].label) || cur;
  var h =
    "Spoofer 3.1.0 · " +
    label +
    " · ID " +
    STATS.identifies +
    " · native " +
    STATS.nativeHits;

  if (React && React.createElement) {
    /* Forms */
    if (Forms && Forms.FormRow) {
      try {
        var kids = [];
        kids.push(
          React.createElement(Forms.FormRow, {
            label: "Spoofer 3.1.0",
            subLabel: h
          })
        );
        if (Forms.FormDivider) kids.push(React.createElement(Forms.FormDivider, null));
        kids.push(
          React.createElement(Forms.FormRow, {
            label: "Pick device",
            subLabel: "ActionSheet of all profiles",
            onPress: openPicker
          })
        );
        kids.push(
          React.createElement(Forms.FormRow, {
            label: "Force reconnect",
            subLabel: "Re-run IDENTIFY with current profile",
            onPress: forceReconnect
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
          return React.createElement(
            Forms.FormSection,
            { title: "Device spoof" },
            kids
          );
        return React.createElement(React.Fragment || "div", null, kids);
      } catch (e) {
        log("Forms settings error", String(e));
      }
    }

    /* RN ScrollView — always a real tree so wrench is not blank */
    if (RN && (RN.ScrollView || RN.View) && RN.Text) {
      try {
        var Scroll = RN.ScrollView || RN.View;
        var Touch = RN.TouchableOpacity || RN.Pressable || RN.View;
        var rows = [];
        rows.push(
          React.createElement(
            RN.Text,
            {
              key: "h",
              style: {
                color: "#fff",
                fontSize: 18,
                fontWeight: "700",
                margin: 16
              }
            },
            "Spoofer 3.1.0 — " + label
          )
        );
        rows.push(
          React.createElement(
            RN.Text,
            {
              key: "s",
              style: { color: "#888", marginHorizontal: 16, marginBottom: 12 }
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
              onPress: openPicker,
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
              {
                style: {
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "600"
                }
              },
              "Pick device"
            )
          )
        );
        rows.push(
          React.createElement(
            Touch,
            {
              key: "rc",
              onPress: forceReconnect,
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
              {
                style: {
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "600"
                }
              },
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
        return React.createElement(Scroll, { style: { flex: 1 } }, rows);
      } catch (e) {
        log("RN settings error", String(e));
      }
    }

    /* absolute minimum non-null element */
    try {
      return React.createElement(
        "div",
        { style: { padding: 16, color: "#fff" } },
        h + " — open ActionSheet"
      );
    } catch (_e) {}
  }

  try {
    openPicker();
  } catch (_e) {}
  /* never leave settings as undefined-behavior; null disables nothing once component exists */
  return null;
}

return {
  onLoad: onLoad,
  onUnload: onUnload,
  settings: Settings
};
})()
