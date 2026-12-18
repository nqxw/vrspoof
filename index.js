(()=>{
/**
 * Spoofer 6.0.0 by sy — Endcord only.
 * Lean rewrite: IDENTIFY inject only, no boot force-close, Settings never writes.
 * Multispoof satellites optional.
 */
var storage=vendetta.plugin.storage,logger=vendetta.logger,metro=vendetta.metro,ui=vendetta.ui||{},patcher=vendetta.patcher;
function log(){try{var a=["[Spoofer]"];for(var i=0;i<arguments.length;i++)a.push(arguments[i]);if(logger&&logger.log)logger.log.apply(logger,a);}catch(_e){}}
function toast(m){try{if(ui.toasts&&ui.toasts.showToast)ui.toasts.showToast(String(m));}catch(_e){}log("toast:",m);}
function fbp(){try{if(metro.findByProps)return metro.findByProps.apply(metro,arguments);}catch(_e){}return null;}
function fbs(n){try{if(metro.findByStoreName)return metro.findByStoreName(n);}catch(_e){}return null;}

var PRESETS={"desktop": {"label": "Windows Desktop", "os": "Windows", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "windows": {"label": "Windows", "os": "Windows", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "macos": {"label": "macOS", "os": "Mac OS X", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "25.1.0", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "linux": {"label": "Linux", "os": "Linux", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "6.8.0", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "web": {"label": "Browser", "os": "Windows", "browser": "Chrome", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.80 Safari/537.36", "browser_version": "156.0.8078.80", "os_version": "10", "client_build_number": 675174, "release_channel": "stable", "slot": "web", "client_version": "1.0.9266"}, "mobile": {"label": "Android", "os": "Android", "browser": "Discord Android", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord-Android/251200", "browser_version": "251.20", "os_version": "14", "client_build_number": 251200, "release_channel": "stable", "slot": "mobile", "client_version": "251.20"}, "android": {"label": "Android", "os": "Android", "browser": "Discord Android", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord-Android/251200", "browser_version": "251.20", "os_version": "14", "client_build_number": 251200, "release_channel": "stable", "slot": "mobile", "client_version": "251.20"}, "ios": {"label": "iOS", "os": "iOS", "browser": "Discord iOS", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord/75100 CFNetwork/1490.0.4 Darwin/23.2.0", "browser_version": "751.0", "os_version": "17.2", "client_build_number": 75100, "release_channel": "stable", "slot": "mobile", "client_version": "751.0"}, "vr": {"label": "Quest VR", "os": "Windows", "browser": "Discord VR", "device": "Oculus Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "quest": {"label": "Quest 3", "os": "Windows", "browser": "Discord VR", "device": "Oculus Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "quest3": {"label": "Quest 3", "os": "Windows", "browser": "Discord VR", "device": "Oculus Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "xbox": {"label": "Xbox", "os": "Xbox", "browser": "Discord Embedded App", "device": "Xbox Series X", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.2486.0 Safari/537.36 Edge/13.10586", "browser_version": "", "os_version": "Xbox", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}, "playstation": {"label": "PlayStation", "os": "PlayStation", "browser": "Discord Embedded App", "device": "PlayStation 5", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (PlayStation; PlayStation 5/10.00) AppleWebKit/605.1.15 (KHTML, like Gecko)", "browser_version": "", "os_version": "10.00", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}};
var ORDER=["desktop", "windows", "macos", "linux", "web", "mobile", "android", "ios", "vr", "quest", "quest3", "xbox", "playstation"];
var VALID={desktop:1,web:1,mobile:1,embedded:1,vr:1};
var CAPABILITIES=16381;
var _nativeStringify=JSON.stringify.bind(JSON);
var _injecting=false;
var unpatches=[];
var STATS={identifies:0,reconnects:0};
var lastReconnectAt=0;
var lastApplyAt=0;
var M={React:null,RN:null,Forms:null,GatewayStore:null,SuperProps:null,Http:null,Dispatcher:null,Auth:null,UserStore:null,PresenceStore:null,SessionsStore:null,NativeWS:null};

/* multispoof */
var MAX_SATS=3,STAGGER_MS=3500,READY_TIMEOUT_MS=22000,SAT_MAX_RETRY=2;
var satellites=[],multiRunning=false,multiStatus="",multiGen=0;
var ALIASES={pc:"desktop",win:"windows",mac:"macos",browser:"web",phone:"mobile",iphone:"ios",ps:"playstation",quest:"vr"};

function keep(u){if(typeof u==="function")unpatches.push(u);}
function uuid(){try{if(typeof crypto!=="undefined"&&crypto.randomUUID)return crypto.randomUUID();}catch(_e){}return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==="x"?r:(r&0x3|0x8)).toString(16);});}

function profileKey(){
  try{var k=storage.profile;if(typeof k==="string"&&PRESETS[k])return k;}catch(_e){}
  return "vr";
}
function preset(){return PRESETS[profileKey()]||PRESETS.vr;}
function slotOf(){var s=preset().slot;return VALID[s]?s:"desktop";}

function fullProps(){
  var p=preset(),out={},k;
  for(k in p)if(Object.prototype.hasOwnProperty.call(p,k)&&k!=="label"&&k!=="slot")out[k]=p[k];
  out.system_locale=(storage.locale||out.system_locale||"en-US");
  out.referrer="";out.referring_domain="";out.referrer_current="";out.referring_domain_current="";
  out.client_event_source=null;out.has_client_mods=false;out.client_app_state="focused";
  out.client_launch_id=uuid();out.launch_signature=uuid();
  out.client_heartbeat_session_id=uuid();out.installation_id=uuid();
  out.$os=out.os;out.$browser=out.browser;out.$device=out.device||"";
  return out;
}

function injectOp2(data){
  if(!data||typeof data!=="object")return data;
  if(data.op!==2&&data.op!=="2")return data;
  if(_injecting)return data;
  try{
    _injecting=true;
    var pr=fullProps(),d={},src=data.d||{},k;
    for(k in src)if(Object.prototype.hasOwnProperty.call(src,k))d[k]=src[k];
    d.properties=pr;d.client_properties=pr;
    if(d.capabilities==null)d.capabilities=CAPABILITIES;
    var out={};for(k in data)if(Object.prototype.hasOwnProperty.call(data,k))out[k]=data[k];
    out.d=d;
    STATS.identifies++;
    try{storage.lastIdentify=pr.browser+" / "+(pr.device||pr.os);}catch(_e){}
    log("IDENTIFY #"+STATS.identifies,pr.browser,pr.os,pr.device||"-","→"+slotOf());
    setTimeout(paintLocal,300);
    return out;
  }catch(e){log("inject",String(e));return data;}
  finally{_injecting=false;}
}
function injectStr(str){
  if(typeof str!=="string"||str.length<12)return str;
  if(str.indexOf('"op":2')===-1&&str.indexOf('"op": 2')===-1)return str;
  if(str.indexOf('"token"')===-1)return str;
  try{
    var p=JSON.parse(str);
    if(p&&(p.op===2||p.op==="2")&&p.d&&p.d.token){
      var f=injectOp2(p);
      if(f!==p)return _nativeStringify(f);
    }
  }catch(_e){}
  return str;
}

function resolve(){
  try{M.React=(metro.common&&metro.common.React)||fbp("useState","createElement");}catch(_e){}
  try{M.RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView");}catch(_e2){}
  try{M.Forms=(ui.components&&ui.components.Forms)||fbp("FormSection","FormRow")||fbp("FormRow");}catch(_e3){}
  try{M.GatewayStore=fbs("GatewayConnectionStore")||fbs("GatewaySocketStore")||fbp("getSocket","connect");}catch(_e4){}
  try{M.SuperProps=fbp("getSuperProperties","getSuperPropertiesBase64")||fbp("getSuperProperties");}catch(_e5){}
  try{M.Http=fbp("getAPIBaseURL","get")||fbp("get","post","put");}catch(_e6){}
  try{M.Dispatcher=(metro.common&&metro.common.FluxDispatcher)||fbp("dispatch","subscribe");}catch(_e7){}
  try{M.Auth=fbs("AuthenticationStore")||fbp("getToken");}catch(_e8){}
  try{M.UserStore=fbs("UserStore")||fbp("getCurrentUser");}catch(_e9){}
  try{M.PresenceStore=fbs("PresenceStore")||fbp("getStatus","getClientStatus");}catch(_e10){}
  try{M.SessionsStore=fbs("SessionsStore")||fbp("getSessions");}catch(_e11){}
  try{
    var NM=null;
    if(M.RN&&M.RN.NativeModules)NM=M.RN.NativeModules;
    if(!NM){var rn=fbp("NativeModules","Platform");if(rn)NM=rn.NativeModules;}
    if(NM)M.NativeWS=NM.WebSocketModule||NM.NativeWebSocketModule||null;
  }catch(_e12){}
}

function paintLocal(){
  var now=Date.now();
  if(now-lastApplyAt<500)return;
  lastApplyAt=now;
  try{
    var slot=slotOf();
    if(M.PresenceStore&&typeof M.PresenceStore.getClientStatus==="function"){
      /* best-effort — don't throw */
    }
    if(M.SuperProps){
      var pr=fullProps();
      try{if("superProperties" in M.SuperProps)M.SuperProps.superProperties=pr;}catch(_e){}
      try{if(typeof M.SuperProps.getSuperProperties==="function"&&!M.SuperProps.__sp){
        var o=M.SuperProps.getSuperProperties.bind(M.SuperProps);
        M.SuperProps.getSuperProperties=function(){return fullProps();};
        M.SuperProps.__sp=true;
        keep(function(){try{M.SuperProps.getSuperProperties=o;delete M.SuperProps.__sp;}catch(_e2){}});
      }}catch(_e3){}
    }
  }catch(e){log("paint",String(e));}
}

function patchSocket(sock){
  if(!sock||typeof sock.send!=="function"||sock.__spoofer)return;
  try{
    var orig=sock.send.bind(sock);
    sock.send=function(){
      try{
        var a=arguments;
        if(a.length>=1&&typeof a[0]==="string")return orig(injectStr(a[0]));
        if(a.length>=1&&a[0]&&typeof a[0]==="object"&&(a[0].op===2||a[0].op==="2"))return orig(injectOp2(a[0]));
        if(a.length>=2&&(a[0]===2||a[0]==="2")&&a[1]&&typeof a[1]==="object"){
          var pr=fullProps();a[1].properties=pr;a[1].client_properties=pr;
          if(a[1].capabilities==null)a[1].capabilities=CAPABILITIES;
          STATS.identifies++;log("IDENTIFY loose",pr.browser);
        }
      }catch(e){log("send wrap",String(e));}
      return orig.apply(sock,arguments);
    };
    sock.__spoofer=true;
    log("socket patched");
  }catch(e){log("patchSocket",String(e));}
}

function patchGateway(){
  var store=M.GatewayStore;if(!store)return;
  try{
    if(typeof store.getSocket==="function"){
      var g=store.getSocket.bind(store);
      store.getSocket=function(){var s=g.apply(this,arguments);try{patchSocket(s);}catch(_e){}return s;};
      keep(function(){try{store.getSocket=g;}catch(_e){}});
    }
  }catch(e){log("patchGW",String(e));}
  try{patchSocket(typeof store.getSocket==="function"?store.getSocket():null);}catch(_e2){}
  ["send","sendIdentify","identify"].forEach(function(fn){
    if(!store||typeof store[fn]!=="function"||!patcher||!patcher.before)return;
    try{
      var u=patcher.before(fn,store,function(args){
        try{
          if(!args||!args.length)return;
          if(typeof args[0]==="string")args[0]=injectStr(args[0]);
          else if(args[0]&&typeof args[0]==="object"&&(args[0].op===2||args[0].op==="2"))args[0]=injectOp2(args[0]);
        }catch(_e){}
      });
      if(u)keep(u);
    }catch(_e2){}
  });
}

function patchNative(){
  if(!M.NativeWS||typeof M.NativeWS.send!=="function"||M.NativeWS.__spoofer)return;
  try{
    var o=M.NativeWS.send.bind(M.NativeWS);
    M.NativeWS.send=function(){
      try{
        var a=arguments;
        if(a.length>=2&&typeof a[1]==="string")return o(a[0],injectStr(a[1]));
        if(a.length>=1&&typeof a[0]==="string")return o(injectStr(a[0]));
      }catch(e){log("native",String(e));}
      return o.apply(M.NativeWS,arguments);
    };
    M.NativeWS.__spoofer=true;
    keep(function(){try{M.NativeWS.send=o;delete M.NativeWS.__spoofer;}catch(_e){}});
  }catch(e){log("patchNative",String(e));}
}

function patchJson(){
  try{
    var orig=_nativeStringify;
    JSON.stringify=function(value){
      try{
        if(!_injecting&&value&&typeof value==="object"&&(value.op===2||value.op==="2")&&value.d&&value.d.token)
          value=injectOp2(value);
      }catch(_e){}
      return orig.apply(this,arguments);
    };
    keep(function(){JSON.stringify=orig;});
  }catch(e){log("patchJson",String(e));}
}

function patchDispatcher(){
  var D=M.Dispatcher;if(!D||typeof D.subscribe!=="function")return;
  try{
    var u=D.subscribe("CONNECTION_OPEN",function(){
      setTimeout(function(){try{resolve();patchGateway();patchNative();var s=M.GatewayStore&&M.GatewayStore.getSocket&&M.GatewayStore.getSocket();patchSocket(s);paintLocal();}catch(_e){}},100);
    });
    if(typeof u==="function")keep(u);
  }catch(_e){}
  try{
    var u2=D.subscribe("SESSIONS_REPLACE",function(){setTimeout(paintLocal,50);});
    if(typeof u2==="function")keep(u2);
  }catch(_e2){}
}

function softReconnect(){
  var now=Date.now();
  if(now-lastReconnectAt<6000){toast("wait…");return;}
  lastReconnectAt=now;STATS.reconnects++;
  try{
    resolve();
    var store=M.GatewayStore,sock=null;
    try{if(store&&store.getSocket)sock=store.getSocket();}catch(_e){}
    if(sock){
      var ws=sock.webSocket||sock._ws||sock.ws;
      if(ws&&typeof ws.close==="function"){try{ws.close(1000,"spoof");}catch(_e2){try{ws.close();}catch(_e3){}}}
      else if(typeof sock.close==="function"){try{sock.close();}catch(_e4){}}
    }
    toast("reconnect…");
  }catch(e){log("reconnect",String(e));}
  setTimeout(function(){try{resolve();patchGateway();patchNative();paintLocal();}catch(_e){}},1000);
}

function setProfile(key){
  if(!PRESETS[key])return;
  try{storage.profile=key;}catch(_e){}
  toast("→ "+PRESETS[key].label+" ["+PRESETS[key].slot+"]");
  try{paintLocal();}catch(_e2){}
  /* do NOT auto force-close — user taps Reconnect if needed */
}

/* ---- multispoof (lean) ---- */
function getToken(){
  try{resolve();if(M.Auth&&M.Auth.getToken){var t=M.Auth.getToken();if(t&&String(t).length>20)return String(t).replace(/^Bot\s+/i,"").trim();}}catch(_e){}
  try{var m=fbp("getToken");if(m&&m.getToken){var t2=m.getToken();if(t2)return String(t2).replace(/^Bot\s+/i,"").trim();}}catch(_e2){}
  return "";
}
function stopAllMulti(){
  multiRunning=false;multiGen++;
  for(var i=0;i<satellites.length;i++){
    var sat=satellites[i];
    try{sat.stop=true;}catch(_e){}
    try{if(sat.hb)clearInterval(sat.hb);}catch(_e2){}
    try{if(sat.ws){sat.ws.onclose=null;sat.ws.close(1000);}}catch(_e3){}
  }
  satellites=[];multiStatus="stopped";toast("multispoof stopped");
}
function startSatellite(key,gen){
  return new Promise(function(resolve){
    if(!multiRunning||gen!==multiGen){resolve(false);return;}
    var prset=PRESETS[key];if(!prset){resolve(false);return;}
    var token=getToken();if(!token){resolve(false);return;}
    var pr=fullProps(); /* wrong profile — rebuild from preset */
    var out={},k;for(k in prset)if(k!=="label"&&k!=="slot")out[k]=prset[k];
    out.has_client_mods=false;out.client_event_source=null;out.client_app_state="focused";
    out.client_launch_id=uuid();out.launch_signature=uuid();out.client_heartbeat_session_id=uuid();
    var sat={key:key,label:prset.label,stop:false,ready:false,ws:null,hb:null};
    satellites.push(sat);
    var settled=false;
    function done(ok){if(settled)return;settled=true;if(!ok){try{sat.stop=true;if(sat.ws)sat.ws.close();}catch(_e){}satellites=satellites.filter(function(s){return s!==sat;});}resolve(ok);}
    var ws;try{ws=new WebSocket("wss://gateway.discord.gg/?v=9&encoding=json");}catch(e){done(false);return;}
    sat.ws=ws;
    ws.onmessage=function(ev){
      if(sat.stop)return;
      var data;try{data=JSON.parse(ev.data);}catch(_e){return;}
      if(data.op===10){
        var hbMs=(data.d&&data.d.heartbeat_interval)||41250;
        try{ws.send(_nativeStringify({op:2,d:{token:token,capabilities:CAPABILITIES,properties:out,compress:false,presence:{status:"online",since:0,activities:[],afk:false},client_state:{guild_versions:{}}}}));}catch(e){done(false);return;}
        sat.hb=setInterval(function(){if(!sat.stop&&ws.readyState===1)try{ws.send(_nativeStringify({op:1,d:null}));}catch(_e){}},Math.max(15000,hbMs*0.85));
      }else if(data.t==="READY"){sat.ready=true;multiStatus="live: "+satellites.filter(function(s){return s.ready;}).map(function(s){return s.label;}).join(", ");done(true);}
      else if(data.op===7||data.op===9){try{ws.close();}catch(_e){}}
    };
    ws.onerror=function(){if(!sat.ready)done(false);};
    ws.onclose=function(){try{if(sat.hb)clearInterval(sat.hb);}catch(_e){};if(!sat.ready)done(false);};
    setTimeout(function(){if(!sat.ready)done(false);},READY_TIMEOUT_MS);
  });
}
async function startMulti(keys){
  stopAllMulti();multiRunning=true;multiGen++;var gen=multiGen;
  var norm=[],seen={};
  for(var i=0;i<(keys||[]).length;i++){var k=ALIASES[String(keys[i]).toLowerCase()]||String(keys[i]).toLowerCase();if(PRESETS[k]&&!seen[k]){seen[k]=1;norm.push(k);}}
  norm=norm.slice(0,MAX_SATS);
  if(!norm.length){multiRunning=false;toast("pick platforms");return;}
  toast("multi "+norm.join(","));
  var live=0;
  for(var j=0;j<norm.length;j++){
    if(!multiRunning||gen!==multiGen)break;
    if(await startSatellite(norm[j],gen))live++;
    if(j<norm.length-1)await new Promise(function(r){setTimeout(r,STAGGER_MS);});
  }
  multiStatus=live?("live x"+live):"none";
  toast(multiStatus);
}

function onLoad(){
  try{
    if(typeof storage.profile!=="string"||!PRESETS[storage.profile])storage.profile="vr";
    if(!Array.isArray(storage.multiKeys))storage.multiKeys=["vr","mobile"];
    resolve();
    patchJson();
    patchGateway();
    patchNative();
    patchDispatcher();
    paintLocal();
    setTimeout(function(){try{resolve();patchGateway();patchNative();var s=M.GatewayStore&&M.GatewayStore.getSocket&&M.GatewayStore.getSocket();patchSocket(s);}catch(_e){}},2000);
    setTimeout(function(){try{resolve();patchGateway();}catch(_e){}},5000);
    var p=preset();
    toast("Spoofer 6.0 · "+p.label+" ["+p.slot+"]");
    log("onLoad 6.0.0",p.label);
  }catch(e){log("onLoad",String(e));try{toast("Spoofer loaded");}catch(_e){}}
}
function onUnload(){
  try{stopAllMulti();}catch(_e){}
  for(var i=0;i<unpatches.length;i++){try{unpatches[i]();}catch(_e2){}}
  unpatches.length=0;
}

function Settings(){
  try{
    resolve();
    try{if(vendetta.storage&&vendetta.storage.useProxy)vendetta.storage.useProxy(storage);}catch(_e){}
    var React=M.React,RN=M.RN,Forms=M.Forms;
    if(!React||!React.createElement)return null;
    var cur=profileKey(),p=preset(),h=p.label+" → "+p.slot+" · ID "+STATS.identifies+" · RC "+STATS.reconnects+(multiRunning?(" · "+multiStatus):"");

    if(Forms&&Forms.FormRow){
      try{
        var kids=[];
        kids.push(React.createElement(Forms.FormRow,{label:"Spoofer 6.0",subLabel:h}));
        kids.push(React.createElement(Forms.FormRow,{label:"Reconnect (apply spoof)",subLabel:"tap after picking device",onPress:function(){softReconnect();}}));
        kids.push(React.createElement(Forms.FormRow,{
          label:multiRunning?"Stop multispoof":"Start multispoof",
          subLabel:(storage.multiKeys||[]).join(", ")||"vr, mobile",
          onPress:function(){if(multiRunning)stopAllMulti();else startMulti(storage.multiKeys&&storage.multiKeys.length?storage.multiKeys:["vr","mobile"]);}
        }));
        var picks=["desktop","mobile","ios","vr","web","xbox","playstation"];
        for(var i=0;i<picks.length;i++){(function(pk){
          if(!PRESETS[pk])return;
          var on=Array.isArray(storage.multiKeys)&&storage.multiKeys.indexOf(pk)>=0;
          kids.push(React.createElement(Forms.FormRow,{label:(on?"✓ ":"○ ")+"multi "+pk,onPress:function(){
            var arr=Array.isArray(storage.multiKeys)?storage.multiKeys.slice():[];
            var ix=arr.indexOf(pk);if(ix>=0)arr.splice(ix,1);else if(arr.length<MAX_SATS)arr.push(pk);
            try{storage.multiKeys=arr;}catch(_e){}
          }}));
        })(picks[i]);}
        kids.push(React.createElement(Forms.FormRow,{label:"Devices — tap to select",subLabel:"then Reconnect"}));
        for(var j=0;j<ORDER.length;j++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          kids.push(React.createElement(Forms.FormRow,{
            label:(cur===key?"✓ ":"")+pr.label,
            subLabel:pr.slot+" · "+pr.browser,
            onPress:function(){setProfile(key);}
          }));
        })(ORDER[j]);}
        if(Forms.FormSection)return React.createElement(Forms.FormSection,{title:"Spoofer"},kids);
        return React.createElement(React.Fragment,null,kids);
      }catch(e){log("forms",String(e));}
    }
    if(RN&&RN.Text){
      try{
        var Scroll=RN.ScrollView||RN.View,Touch=RN.TouchableOpacity||RN.Pressable||RN.View,rows=[];
        rows.push(React.createElement(RN.Text,{key:"t",style:{color:"#fff",fontSize:18,margin:16,fontWeight:"700"}},"Spoofer 6.0"));
        rows.push(React.createElement(RN.Text,{key:"h",style:{color:"#888",marginHorizontal:16,marginBottom:12}},h));
        rows.push(React.createElement(Touch,{key:"rc",onPress:softReconnect,style:{padding:14,backgroundColor:"#5865F2",marginHorizontal:16,borderRadius:8,marginBottom:8}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"700"}},"Reconnect")));
        for(var k=0;k<ORDER.length;k++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          rows.push(React.createElement(Touch,{key:key,onPress:function(){setProfile(key);},style:{padding:14,borderBottomWidth:1,borderBottomColor:"#333"}},
            React.createElement(RN.Text,{style:{color:cur===key?"#5865F2":"#fff"}},(cur===key?"✓ ":"")+pr.label+" → "+pr.slot)));
        })(ORDER[k]);}
        return React.createElement(Scroll,{style:{flex:1}},rows);
      }catch(e){log("rn",String(e));}
    }
  }catch(e){log("Settings",String(e));}
  return null;
}

return{onLoad:onLoad,onUnload:onUnload,settings:Settings};
})()
