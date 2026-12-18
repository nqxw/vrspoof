(()=>{
/**
 * Spoofer 6.3.0 by sy — Endcord only.
 * V4.4-shape: NativeWS + GatewaySocket + WS.prototype + JSON IDENTIFY inject.
 * ScrollView settings. Multispoof max 5, stable READY/heartbeat/retry, per-preset props.
 */
var storage=vendetta.plugin.storage,logger=vendetta.logger,metro=vendetta.metro,ui=vendetta.ui||{},patcher=vendetta.patcher;
function log(){try{var a=["[Spoofer]"];for(var i=0;i<arguments.length;i++)a.push(arguments[i]);if(logger&&logger.log)logger.log.apply(logger,a);}catch(_e){}}
function toast(m){try{if(ui.toasts&&ui.toasts.showToast)ui.toasts.showToast(String(m));}catch(_e){}log("toast:",m);}
function fbp(){try{if(metro.findByProps)return metro.findByProps.apply(metro,arguments);}catch(_e){}return null;}
function fbs(n){try{if(metro.findByStoreName)return metro.findByStoreName(n);}catch(_e){}return null;}

var PRESETS={"desktop": {"label": "Windows Desktop", "os": "Windows", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "windows": {"label": "Windows", "os": "Windows", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "macos": {"label": "macOS", "os": "Mac OS X", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "25.1.0", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "linux": {"label": "Linux", "os": "Linux", "browser": "Discord Client", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "6.8.0", "client_build_number": 675174, "release_channel": "stable", "slot": "desktop", "client_version": "1.0.9266"}, "web": {"label": "Browser", "os": "Windows", "browser": "Chrome", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.80 Safari/537.36", "browser_version": "156.0.8078.80", "os_version": "10", "client_build_number": 675174, "release_channel": "stable", "slot": "web", "client_version": "1.0.9266"}, "browser": {"label": "Browser", "os": "Windows", "browser": "Chrome", "device": "", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.80 Safari/537.36", "browser_version": "156.0.8078.80", "os_version": "10", "client_build_number": 675174, "release_channel": "stable", "slot": "web", "client_version": "1.0.9266"}, "mobile": {"label": "Android", "os": "Android", "browser": "Discord Android", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord-Android/251200", "browser_version": "251.20", "os_version": "14", "client_build_number": 251200, "release_channel": "stable", "slot": "mobile", "client_version": "251.20"}, "android": {"label": "Android", "os": "Android", "browser": "Discord Android", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord-Android/251200", "browser_version": "251.20", "os_version": "14", "client_build_number": 251200, "release_channel": "stable", "slot": "mobile", "client_version": "251.20"}, "phone": {"label": "Android", "os": "Android", "browser": "Discord Android", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord-Android/251200", "browser_version": "251.20", "os_version": "14", "client_build_number": 251200, "release_channel": "stable", "slot": "mobile", "client_version": "251.20"}, "ios": {"label": "iOS", "os": "iOS", "browser": "Discord iOS", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord/75100 CFNetwork/1490.0.4 Darwin/23.2.0", "browser_version": "751.0", "os_version": "17.2", "client_build_number": 75100, "release_channel": "stable", "slot": "mobile", "client_version": "751.0"}, "iphone": {"label": "iPhone", "os": "iOS", "browser": "Discord iOS", "device": "", "system_locale": "en-US", "browser_user_agent": "Discord/75100 CFNetwork/1490.0.4 Darwin/23.2.0", "browser_version": "751.0", "os_version": "17.2", "client_build_number": 75100, "release_channel": "stable", "slot": "mobile", "client_version": "751.0"}, "ipad": {"label": "iPad", "os": "iOS", "browser": "Discord iOS", "device": "iPad", "system_locale": "en-US", "browser_user_agent": "Discord/75100 CFNetwork/1490.0.4 Darwin/23.2.0", "browser_version": "751.0", "os_version": "17.2", "client_build_number": 75100, "release_channel": "stable", "slot": "mobile", "client_version": "751.0"}, "vr": {"label": "Quest VR", "os": "Android", "browser": "Discord VR", "device": "Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "quest": {"label": "Quest 3", "os": "Android", "browser": "Discord VR", "device": "Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "quest3": {"label": "Quest 3", "os": "Android", "browser": "Discord VR", "device": "Quest 3", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "quest2": {"label": "Quest 2", "os": "Android", "browser": "Discord VR", "device": "Quest 2", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36", "browser_version": "42.11.11", "os_version": "10.0.19045", "client_build_number": 675174, "release_channel": "stable", "slot": "vr", "client_version": "1.0.9266"}, "xbox": {"label": "Xbox", "os": "Xbox", "browser": "Discord Embedded App", "device": "Xbox Series X", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.2486.0 Safari/537.36 Edge/13.10586", "browser_version": "", "os_version": "Xbox", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}, "playstation": {"label": "PlayStation", "os": "PlayStation", "browser": "Discord Embedded App", "device": "PlayStation 5", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (PlayStation; PlayStation 5/10.00) AppleWebKit/605.1.15 (KHTML, like Gecko)", "browser_version": "", "os_version": "10.00", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}, "ps": {"label": "PlayStation", "os": "PlayStation", "browser": "Discord Embedded App", "device": "PlayStation 5", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (PlayStation; PlayStation 5/10.00) AppleWebKit/605.1.15 (KHTML, like Gecko)", "browser_version": "", "os_version": "10.00", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}, "console": {"label": "Xbox", "os": "Xbox", "browser": "Discord Embedded App", "device": "Xbox Series X", "system_locale": "en-US", "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.2486.0 Safari/537.36 Edge/13.10586", "browser_version": "", "os_version": "Xbox", "client_build_number": 675174, "release_channel": "stable", "slot": "embedded", "client_version": "1.0.9266"}};
var ORDER=["desktop", "windows", "macos", "linux", "web", "browser", "mobile", "android", "phone", "ios", "iphone", "ipad", "vr", "quest", "quest3", "quest2", "xbox", "playstation", "ps", "console"];
var VALID={desktop:1,web:1,mobile:1,embedded:1,vr:1};
var CAPABILITIES=16381;
var _nativeStringify=JSON.stringify.bind(JSON);
var _injecting=false;
var unpatches=[];
var STATS={identifies:0,reconnects:0};
var lastReconnectAt=0,lastApplyAt=0,bootDone=false;
var M={React:null,RN:null,Forms:null,GatewayStore:null,SuperProps:null,Http:null,Dispatcher:null,Auth:null,UserStore:null,PresenceStore:null,SessionsStore:null,NativeWS:null,WSClass:null,ActionSheet:null};

var MAX_SATS=5,STAGGER_MS=2800,READY_TIMEOUT_MS=28000,SAT_MAX_RETRY=3,HB_FACTOR=0.82;
var satellites=[],multiRunning=false,multiStatus="",multiGen=0;
var ALIASES={pc:"desktop",win:"windows",mac:"macos",browser:"web",website:"web",phone:"mobile",iphone:"ios",ps:"playstation",ps5:"playstation",quest:"vr"};

function keep(u){if(typeof u==="function")unpatches.push(u);}
function uuid(){try{if(typeof crypto!=="undefined"&&crypto.randomUUID)return crypto.randomUUID();}catch(_e){}return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==="x"?r:(r&0x3|0x8)).toString(16);});}

function profileKey(){try{var k=storage.profile;if(typeof k==="string"&&PRESETS[k])return k;}catch(_e){}return "vr";}
function preset(){return PRESETS[profileKey()]||PRESETS.vr;}
function slotOf(){var s=preset().slot;return VALID[s]?s:"desktop";}

function propsFromPreset(p){
  if(!p)return null;
  var out={},k;
  for(k in p)if(Object.prototype.hasOwnProperty.call(p,k)&&k!=="label"&&k!=="slot")out[k]=p[k];
  out.system_locale=storage.locale||out.system_locale||"en-US";
  out.referrer="";out.referring_domain="";out.referrer_current="";out.referring_domain_current="";
  out.client_event_source=null;out.has_client_mods=false;out.client_app_state="focused";
  if(Number(storage.buildNumber)>0)out.client_build_number=Number(storage.buildNumber);
  else if(!out.client_build_number)out.client_build_number=675174;
  out.client_launch_id=uuid();out.launch_signature=uuid();
  out.client_heartbeat_session_id=uuid();out.installation_id=uuid();
  out.$os=out.os;out.$browser=out.browser;out.$device=out.device||"";
  return out;
}
function fullProps(){return propsFromPreset(preset());}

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
    out.d=d;STATS.identifies++;
    try{storage.lastIdentify=pr.browser+" / "+(pr.device||pr.os)+" → "+slotOf();}catch(_e){}
    log("IDENTIFY #"+STATS.identifies,pr.browser,pr.os,pr.device||"-","→"+slotOf());
    setTimeout(paintLocal,250);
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
  try{M.GatewayStore=fbs("GatewayConnectionStore")||fbs("GatewaySocketStore")||fbp("getSocket","connect")||fbp("getSocket");}catch(_e4){}
  try{M.SuperProps=fbp("getSuperProperties","getSuperPropertiesBase64")||fbp("getSuperProperties");}catch(_e5){}
  try{M.Http=fbp("getAPIBaseURL","get")||fbp("get","post","put");}catch(_e6){}
  try{M.Dispatcher=(metro.common&&metro.common.FluxDispatcher)||fbp("dispatch","subscribe")||fbp("subscribe","unsubscribe");}catch(_e7){}
  try{M.Auth=fbs("AuthenticationStore")||fbp("getToken");}catch(_e8){}
  try{M.UserStore=fbs("UserStore")||fbp("getCurrentUser");}catch(_e9){}
  try{M.PresenceStore=fbs("PresenceStore")||fbp("getStatus","getClientStatus");}catch(_e10){}
  try{M.SessionsStore=fbs("SessionsStore")||fbp("getSessions");}catch(_e11){}
  try{M.WSClass=fbp("OPEN","CLOSING","CONNECTING")||fbp("OPEN","CLOSED","CONNECTING");}catch(_e12){}
  try{M.ActionSheet=fbp("showSimpleActionSheet");}catch(_e13){}
  try{
    var NM=null;
    if(M.RN&&M.RN.NativeModules)NM=M.RN.NativeModules;
    if(!NM){var rn=fbp("NativeModules","Platform");if(rn)NM=rn.NativeModules;}
    if(NM)M.NativeWS=NM.WebSocketModule||NM.NativeWebSocketModule||NM.WebsocketModule||null;
  }catch(_e13){}
  log("mods GW="+!!M.GatewayStore+" NWS="+!!M.NativeWS+" Super="+!!M.SuperProps+" WSClass="+!!M.WSClass);
}

function paintLocal(){
  var now=Date.now();
  if(now-lastApplyAt<400)return;
  lastApplyAt=now;
  try{
    var slot=slotOf(),pr=fullProps();
    if(M.SuperProps){
      try{if("superProperties" in M.SuperProps)M.SuperProps.superProperties=pr;}catch(_e){}
      try{if("_superProperties" in M.SuperProps)M.SuperProps._superProperties=pr;}catch(_e2){}
      try{
        if(typeof M.SuperProps.getSuperProperties==="function"&&!M.SuperProps.__sp){
          var o=M.SuperProps.getSuperProperties.bind(M.SuperProps);
          M.SuperProps.getSuperProperties=function(){return fullProps();};
          M.SuperProps.__sp=true;
          keep(function(){try{M.SuperProps.getSuperProperties=o;delete M.SuperProps.__sp;}catch(_e3){}});
        }
      }catch(_e4){}
      try{
        if(typeof M.SuperProps.getSuperPropertiesBase64==="function"&&!M.SuperProps.__spb){
          var o2=M.SuperProps.getSuperPropertiesBase64.bind(M.SuperProps);
          M.SuperProps.getSuperPropertiesBase64=function(){
            try{return btoa(unescape(encodeURIComponent(_nativeStringify(fullProps()))));}catch(_e){return o2();}
          };
          M.SuperProps.__spb=true;
          keep(function(){try{M.SuperProps.getSuperPropertiesBase64=o2;delete M.SuperProps.__spb;}catch(_e5){}});
        }
      }catch(_e6){}
    }
    /* presence client status paint — best effort */
    try{
      if(M.PresenceStore&&M.UserStore&&M.UserStore.getCurrentUser){
        var me=M.UserStore.getCurrentUser();
        if(me&&me.id&&typeof M.PresenceStore.getClientStatus==="function"&&!M.PresenceStore.__sp){
          var gc=M.PresenceStore.getClientStatus.bind(M.PresenceStore);
          M.PresenceStore.getClientStatus=function(userId){
            var st=gc(userId);
            try{
              if(String(userId)===String(me.id)){
                var next={};if(st&&typeof st==="object"){var k;for(k in st)if(Object.prototype.hasOwnProperty.call(st,k))next[k]=st[k];}
                var status=(typeof M.PresenceStore.getStatus==="function"&&M.PresenceStore.getStatus(userId))||"online";
                next[slot]=status;
                return next;
              }
            }catch(_e7){}
            return st;
          };
          M.PresenceStore.__sp=true;
          keep(function(){try{M.PresenceStore.getClientStatus=gc;delete M.PresenceStore.__sp;}catch(_e8){}});
        }
      }
    }catch(_e9){}
  }catch(e){log("paint",String(e));}
}

function wrapSend(orig,kind){
  return function(){
    try{
      var a=arguments;
      if(kind==="native"){
        if(a.length>=2&&typeof a[1]==="string")return orig.call(this,a[0],injectStr(a[1]));
        if(a.length>=1&&typeof a[0]==="string")return orig.call(this,injectStr(a[0]));
      }else if(kind==="ws"){
        if(a.length>=1){
          if(typeof a[0]==="string")return orig.call(this,injectStr(a[0]));
          if(a[0]&&typeof a[0]==="object"&&(a[0].op===2||a[0].op==="2"))return orig.call(this,injectOp2(a[0]));
        }
      }else if(kind==="sock"){
        if(a.length>=1&&typeof a[0]==="string")return orig.call(this,injectStr(a[0]));
        if(a.length>=1&&a[0]&&typeof a[0]==="object"&&(a[0].op===2||a[0].op==="2"))return orig.call(this,injectOp2(a[0]));
        if(a.length>=2&&(a[0]===2||a[0]==="2")&&a[1]&&typeof a[1]==="object"){
          var pr=fullProps();a[1].properties=pr;a[1].client_properties=pr;
          if(a[1].capabilities==null)a[1].capabilities=CAPABILITIES;
          STATS.identifies++;log("IDENTIFY loose",pr.browser);
        }
      }
    }catch(e){log("wrap "+kind,String(e));}
    return orig.apply(this,arguments);
  };
}

function patchSocket(sock){
  if(!sock||typeof sock.send!=="function"||sock.__spoofer)return false;
  try{
    sock.send=wrapSend(sock.send.bind(sock),"sock");
    sock.__spoofer=true;
    log("socket patched");
    return true;
  }catch(e){log("patchSocket",String(e));return false;}
}

/* V4.4-shape: RN NativeModules.WebSocketModule.send(socketId, data) */
function patchNative(){
  if(!M.NativeWS||typeof M.NativeWS.send!=="function"||M.NativeWS.__spoofer)return false;
  try{
    var o=M.NativeWS.send.bind(M.NativeWS);
    M.NativeWS.send=wrapSend(o,"native");
    M.NativeWS.__spoofer=true;
    keep(function(){try{M.NativeWS.send=o;delete M.NativeWS.__spoofer;}catch(_e){}});
    log("NativeWS patched");
    return true;
  }catch(e){log("patchNative",String(e));return false;}
}

/* V4.4-shape: WebSocket.prototype.send */
function patchWSProto(WS){
  if(!WS||!WS.prototype||typeof WS.prototype.send!=="function")return false;
  if(WS.prototype.__spoofer)return true;
  try{
    var o=WS.prototype.send;
    WS.prototype.send=wrapSend(o,"ws");
    WS.prototype.__spoofer=true;
    keep(function(){try{WS.prototype.send=o;delete WS.prototype.__spoofer;}catch(_e){}});
    log("WS.prototype patched");
    return true;
  }catch(e){log("patchWSProto",String(e));return false;}
}

function patchGateway(){
  var store=M.GatewayStore;if(!store)return false;
  try{
    if(typeof store.getSocket==="function"){
      var g=store.getSocket.bind(store);
      store.getSocket=function(){var s=g.apply(this,arguments);try{patchSocket(s);}catch(_e){}return s;};
      keep(function(){try{store.getSocket=g;}catch(_e){}});
    }
    try{patchSocket(typeof store.getSocket==="function"?store.getSocket():null);}catch(_e2){}
  }catch(e){log("patchGW",String(e));}
  if(patcher&&patcher.before){
    ["send","sendIdentify","identify"].forEach(function(fn){
      if(typeof store[fn]!=="function")return;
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
  return true;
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
      setTimeout(function(){
        try{
          resolve();patchGateway();patchNative();
          try{if(typeof WebSocket!=="undefined")patchWSProto(WebSocket);}catch(_e){}
          patchWSProto(M.WSClass);
          var s=M.GatewayStore&&M.GatewayStore.getSocket&&M.GatewayStore.getSocket();
          patchSocket(s);paintLocal();
        }catch(_e2){}
      },80);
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
  setTimeout(function(){try{resolve();patchGateway();patchNative();patchWSProto(M.WSClass);try{if(typeof WebSocket!=="undefined")patchWSProto(WebSocket);}catch(_e){}paintLocal();}catch(_e5){}},1000);
}

function setProfile(key){
  if(!PRESETS[key])return;
  try{storage.profile=key;}catch(_e){}
  toast("→ "+PRESETS[key].label+" ["+PRESETS[key].slot+"] · reconnecting…");
  try{paintLocal();}catch(_e2){}
  setTimeout(function(){try{softReconnect();}catch(e){log("auto rc",String(e));}},700);
}

function getToken(){
  try{resolve();if(M.Auth&&M.Auth.getToken){var t=M.Auth.getToken();if(t&&String(t).length>20)return String(t).replace(/^Bot\s+/i,"").trim();}}catch(_e){}
  try{var m=fbp("getToken");if(m&&m.getToken){var t2=m.getToken();if(t2)return String(t2).replace(/^Bot\s+/i,"").trim();}}catch(_e2){}
  return "";
}
function stopSatellite(sat){
  if(!sat)return;
  try{sat.stop=true;}catch(_e){}
  try{if(sat.hb){clearInterval(sat.hb);sat.hb=null;}}catch(_e2){}
  try{if(sat.ws){try{sat.ws.onopen=null;sat.ws.onclose=null;sat.ws.onerror=null;sat.ws.onmessage=null;}catch(_e3){}try{if(sat.ws.readyState===0||sat.ws.readyState===1)sat.ws.close(1000);}catch(_e4){}sat.ws=null;}}catch(_e5){}
  sat.ready=false;
}
function stopAllMulti(reason){
  multiRunning=false;multiGen++;
  var old=satellites.slice();satellites=[];
  for(var i=0;i<old.length;i++)stopSatellite(old[i]);
  multiStatus="stopped"+(reason?" · "+reason:"");
  try{storage.multiOn=false;}catch(_e){}
  toast("multispoof stopped");
}
function startSatellite(key,retry,gen){
  retry=retry||0;gen=gen==null?multiGen:gen;
  return new Promise(function(resolve){
    if(!multiRunning||gen!==multiGen){resolve(false);return;}
    var prset=PRESETS[key];if(!prset){resolve(false);return;}
    var token=getToken();if(!token){toast("no token");resolve(false);return;}
    var props=propsFromPreset(prset);
    var sat={key:key,label:prset.label||key,slot:prset.slot||"desktop",stop:false,ready:false,ws:null,hb:null,retries:retry,alive:false};
    satellites.push(sat);
    var settled=false;
    function finish(ok){
      if(settled)return;settled=true;
      if(!ok){
        try{stopSatellite(sat);}catch(_e){}
        satellites=satellites.filter(function(s){return s!==sat;});
      }
      resolve(!!ok);
    }
    function scheduleRetry(){
      if(sat.stop||!multiRunning||gen!==multiGen)return;
      if((sat.retries|0)>=SAT_MAX_RETRY){
        log("sat give up",sat.label);
        satellites=satellites.filter(function(s){return s!==sat;});
        return;
      }
      var nextRetry=(sat.retries|0)+1;
      satellites=satellites.filter(function(s){return s!==sat;});
      var delay=2500+nextRetry*1500;
      log("sat retry",sat.label,"#"+nextRetry,"in",delay);
      setTimeout(function(){
        if(multiRunning&&gen===multiGen)startSatellite(key,nextRetry,gen);
      },delay);
    }
    var ws;
    try{ws=new WebSocket("wss://gateway.discord.gg/?v=9&encoding=json");}
    catch(e){log("sat ws create",String(e));finish(false);return;}
    sat.ws=ws;sat.alive=true;
    ws.onopen=function(){log("sat open",sat.label,"retry",retry);};
    ws.onmessage=function(ev){
      if(sat.stop||gen!==multiGen)return;
      var raw=typeof ev.data==="string"?ev.data:(ev.data&&ev.data.toString?ev.data.toString():"");
      var data;try{data=JSON.parse(raw);}catch(_e){return;}
      if(!data)return;
      if(data.op===10){
        var hbMs=(data.d&&data.d.heartbeat_interval)||41250;
        try{
          var payload={
            op:2,
            d:{
              token:token,
              capabilities:CAPABILITIES,
              properties:props,
              compress:false,
              presence:{status:"online",since:0,activities:[],afk:false},
              client_state:{guild_versions:{},highest_last_message_id:"0",read_state_version:0,user_guild_settings_version:-1,user_settings_version:-1,private_channels_version:"0",api_code_version:0}
            }
          };
          ws.send(_nativeStringify(payload));
          log("sat IDENTIFY",sat.label,props.browser,props.os,props.device||"-","→"+sat.slot);
        }catch(e){log("sat identify fail",String(e));finish(false);return;}
        try{if(sat.hb)clearInterval(sat.hb);}catch(_e2){}
        sat.hb=setInterval(function(){
          if(sat.stop||!ws||ws.readyState!==1||gen!==multiGen)return;
          try{ws.send(_nativeStringify({op:1,d:null}));}catch(_e3){}
        },Math.max(15000,Math.floor(hbMs*HB_FACTOR)));
      }else if(data.op===1){
        try{ws.send(_nativeStringify({op:1,d:null}));}catch(_e){}
      }else if(data.op===0&&data.t==="READY"){
        sat.ready=true;sat.alive=true;
        multiStatus="live x"+satellites.filter(function(s){return s&&s.ready;}).length+" · "+
          satellites.filter(function(s){return s&&s.ready;}).map(function(s){return s.label;}).join(", ");
        log("sat READY",sat.label);
        try{toast("sat READY · "+sat.label);}catch(_e){}
        finish(true);
      }else if(data.op===7){
        log("sat RECONNECT",sat.label);
        try{ws.close(1000,"reconnect");}catch(_e){}
      }else if(data.op===9){
        log("sat INVALID_SESSION",sat.label,data.d);
        try{ws.close(1000,"invalid");}catch(_e){}
      }
    };
    ws.onerror=function(){
      log("sat error",sat.label);
      if(!sat.ready)finish(false);
    };
    ws.onclose=function(){
      sat.alive=false;
      try{if(sat.hb){clearInterval(sat.hb);sat.hb=null;}}catch(_e){}
      if(sat.stop||!multiRunning||gen!==multiGen)return;
      if(sat.ready){
        log("sat closed after READY",sat.label);
        scheduleRetry();
        return;
      }
      finish(false);
      scheduleRetry();
    };
    setTimeout(function(){
      if(!sat.ready){
        log("sat READY timeout",sat.label);
        try{ws.close();}catch(_e){}
        finish(false);
      }
    },READY_TIMEOUT_MS);
  });
}
async function startMulti(keys){
  stopAllMulti("restart");
  multiRunning=true;multiGen++;var gen=multiGen;
  var norm=[],seen={};
  for(var i=0;i<(keys||[]).length;i++){
    var k=String(keys[i]||"").toLowerCase().trim();k=ALIASES[k]||k;
    if(PRESETS[k]&&!seen[k]){seen[k]=1;norm.push(k);}
  }
  if(norm.length>MAX_SATS){
    toast("max "+MAX_SATS+" · using first "+MAX_SATS);
    norm=norm.slice(0,MAX_SATS);
  }
  if(!norm.length){multiRunning=false;toast("pick multi platforms (max "+MAX_SATS+")");return;}
  try{storage.multiKeys=norm;storage.multiOn=true;}catch(_e){}
  multiStatus="starting "+norm.join(", ");
  toast("multispoof ×"+norm.length+" · "+norm.join(", "));
  var live=0,failed=[];
  for(var j=0;j<norm.length;j++){
    if(!multiRunning||gen!==multiGen)break;
    var ok=false;
    try{ok=await startSatellite(norm[j],0,gen);}catch(e){log("start sat",String(e));}
    if(ok)live++;else failed.push(norm[j]);
    if(j<norm.length-1&&multiRunning&&gen===multiGen)
      await new Promise(function(r){setTimeout(r,STAGGER_MS);});
  }
  var labels=satellites.filter(function(s){return s&&s.ready;}).map(function(s){return s.label;});
  multiStatus=live?("live x"+live+" · "+labels.join(", ")):"none stayed up"+(failed.length?(" · fail "+failed.join(",")):"");
  toast(multiStatus);
  try{storage.multiOn=!!live;}catch(_e2){}
}

function onLoad(){
  try{
    if(typeof storage.profile!=="string"||!PRESETS[storage.profile])storage.profile="vr";
    if(!Array.isArray(storage.multiKeys))storage.multiKeys=["vr","mobile"];
    if(typeof storage.locale!=="string")storage.locale="en-US";
    resolve();
    patchJson();
    patchNative();
    patchGateway();
    patchWSProto(M.WSClass);
    try{if(typeof WebSocket!=="undefined")patchWSProto(WebSocket);}catch(_e){}
    patchDispatcher();
    paintLocal();
    setTimeout(function(){
      try{resolve();patchGateway();patchNative();patchWSProto(M.WSClass);
        try{if(typeof WebSocket!=="undefined")patchWSProto(WebSocket);}catch(_e){}
        var s=M.GatewayStore&&M.GatewayStore.getSocket&&M.GatewayStore.getSocket();patchSocket(s);
      }catch(_e2){}
    },1500);
    setTimeout(function(){try{resolve();patchGateway();patchNative();}catch(_e){}},4000);
    var p=preset();
    toast("Spoofer 6.3 · "+p.label+" ["+p.slot+"] · multi max "+MAX_SATS);
    log("onLoad 6.2.0",p.label,p.slot);
    
    setTimeout(function(){
      toast(STATS.identifies?"IDENTIFY x"+STATS.identifies+" · "+slotOf():"pick device → Reconnect");
    },4500);
  }catch(e){log("onLoad",String(e));try{toast("Spoofer 6.3 loaded");}catch(_e){}}
}
function onUnload(){
  try{stopAllMulti("unload");}catch(_e){}
  for(var i=0;i<unpatches.length;i++){try{unpatches[i]();}catch(_e2){}}
  unpatches.length=0;
}

function wrapScroll(React,RN,child){
  try{
    if(RN&&RN.ScrollView){
      return React.createElement(RN.ScrollView,{
        style:{flex:1},
        contentContainerStyle:{paddingBottom:48},
        keyboardShouldPersistTaps:"handled",
        nestedScrollEnabled:true
      },child);
    }
  }catch(_e){}
  return child;
}


function openPicker(){
  try{
    resolve();
    var AS=M.ActionSheet||fbp("showSimpleActionSheet");
    if(!AS||typeof AS.showSimpleActionSheet!=="function"){toast("no ActionSheet — use list");return;}
    var opts=[];
    for(var i=0;i<ORDER.length;i++){(function(key){
      var pr=PRESETS[key];if(!pr)return;
      opts.push({label:pr.label+" → "+pr.slot+" · "+pr.os,onPress:function(){setProfile(key);}});
    })(ORDER[i]);}
    AS.showSimpleActionSheet({title:"Spoofer device",options:opts});
  }catch(e){log("picker",String(e));toast(String(e&&e.message||e));}
}

function Settings(){
  try{
    resolve();
    try{if(vendetta.storage&&vendetta.storage.useProxy)vendetta.storage.useProxy(storage);}catch(_e){}
    var React=M.React,RN=M.RN,Forms=M.Forms;
    if(!React||!React.createElement)return null;
    var cur=profileKey(),p=preset();
    var h=p.label+" → "+p.slot+" · ID "+STATS.identifies+" · RC "+STATS.reconnects+(multiRunning?(" · "+multiStatus):"");

    if(Forms&&Forms.FormRow){
      try{
        var kids=[];
        kids.push(React.createElement(Forms.FormRow,{label:"Spoofer 6.3",subLabel:h}));
        kids.push(React.createElement(Forms.FormRow,{label:"Pick device (sheet)",subLabel:"ActionSheet",onPress:function(){try{openPicker();}catch(_e){}}}));
        kids.push(React.createElement(Forms.FormRow,{label:"Reconnect (apply spoof)",subLabel:"after picking a device",onPress:function(){softReconnect();}}));
        kids.push(React.createElement(Forms.FormRow,{
          label:multiRunning?"Stop multispoof":"Start multispoof",
          subLabel:(Array.isArray(storage.multiKeys)?storage.multiKeys.join(", "):"vr, mobile"),
          onPress:function(){
            if(multiRunning)stopAllMulti("user");
            else startMulti(storage.multiKeys&&storage.multiKeys.length?storage.multiKeys:["vr","mobile"]);
          }
        }));
        var picks=["desktop","mobile","ios","vr","web","xbox","playstation","macos","linux"];
        for(var i=0;i<picks.length;i++){(function(pk){
          if(!PRESETS[pk])return;
          var on=Array.isArray(storage.multiKeys)&&storage.multiKeys.indexOf(pk)>=0;
          kids.push(React.createElement(Forms.FormRow,{
            label:(on?"✓ ":"○ ")+"multi "+pk,
            subLabel:PRESETS[pk].slot,
            onPress:function(){
              var arr=Array.isArray(storage.multiKeys)?storage.multiKeys.slice():[];
              var ix=arr.indexOf(pk);
              if(ix>=0)arr.splice(ix,1);
              else if(arr.length<MAX_SATS)arr.push(pk);
              else toast("max "+MAX_SATS);
              try{storage.multiKeys=arr;}catch(_e){}
            }
          }));
        })(picks[i]);}
        kids.push(React.createElement(Forms.FormRow,{label:"Devices — tap then Reconnect",subLabel:"scroll for all"}));
        for(var j=0;j<ORDER.length;j++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          kids.push(React.createElement(Forms.FormRow,{
            label:(cur===key?"✓ ":"")+pr.label,
            subLabel:pr.slot+" · "+pr.browser,
            onPress:function(){setProfile(key);}
          }));
        })(ORDER[j]);}
        var body=Forms.FormSection
          ? React.createElement(Forms.FormSection,{title:"Spoofer"},kids)
          : React.createElement(React.Fragment,null,kids);
        return wrapScroll(React,RN,body);
      }catch(e){log("forms",String(e));}
    }

    if(RN&&RN.Text){
      try{
        var Scroll=RN.ScrollView||RN.View;
        var Touch=RN.TouchableOpacity||RN.Pressable||RN.View;
        var rows=[];
        rows.push(React.createElement(RN.Text,{key:"t",style:{color:"#fff",fontSize:18,margin:16,fontWeight:"700"}},"Spoofer 6.3"));
        rows.push(React.createElement(RN.Text,{key:"h",style:{color:"#888",marginHorizontal:16,marginBottom:12}},h));
        rows.push(React.createElement(Touch,{key:"rc",onPress:softReconnect,style:{padding:14,backgroundColor:"#5865F2",marginHorizontal:16,borderRadius:8,marginBottom:8}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"700"}},"Reconnect")));
        rows.push(React.createElement(Touch,{key:"ms",onPress:function(){
          if(multiRunning)stopAllMulti("user");
          else startMulti(storage.multiKeys&&storage.multiKeys.length?storage.multiKeys:["vr","mobile"]);
        },style:{padding:14,backgroundColor:multiRunning?"#ED4245":"#3BA55D",marginHorizontal:16,borderRadius:8,marginBottom:12}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"700"}},multiRunning?"Stop multispoof":"Start multispoof")));
        for(var k=0;k<ORDER.length;k++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          rows.push(React.createElement(Touch,{key:key,onPress:function(){setProfile(key);},style:{paddingVertical:14,paddingHorizontal:16,borderBottomWidth:1,borderBottomColor:"#333"}},
            React.createElement(RN.Text,{style:{color:cur===key?"#5865F2":"#fff",fontSize:16}},(cur===key?"✓ ":"")+pr.label+" → "+pr.slot),
            React.createElement(RN.Text,{style:{color:"#888",fontSize:12}},pr.browser)));
        })(ORDER[k]);}
        return React.createElement(Scroll,{style:{flex:1},contentContainerStyle:{paddingBottom:48},keyboardShouldPersistTaps:"handled"},rows);
      }catch(e){log("rn",String(e));}
    }
  }catch(e){log("Settings",String(e));}
  return null;
}

return{onLoad:onLoad,onUnload:onUnload,settings:Settings};
})()
