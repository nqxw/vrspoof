(()=>{
/**
 * Spoofer 5.4.0 by sy — Endcord only.
 * Pass 5.4.0: Settings no ensure loop, safe status, soft boot, device list
 *  - prior 5.3.0: soft setProfile reconnect (no crash), safer close
 *  - prior 5.2.0: Endcord-safe harden (stringify re-entry, Settings no write, apply throttle, soft boot)
 *  - prior 5.1.0: multispoof hardened
 *  - prior 5.0.0: multispoof satellites (fade multispoof.py)
 *  - prior 4.4:
 *  - Sessions toast deduped (no loop after spoof sticks)
 *  - applyLocalPlatform throttled
 *  - prior 4.3 NativeWS / Flux / deep sessions
 */
var storage=vendetta.plugin.storage,logger=vendetta.logger,patcher=vendetta.patcher,metro=vendetta.metro,ui=vendetta.ui||{};
function log(){try{var a=["[Spoofer]"];for(var i=0;i<arguments.length;i++)a.push(arguments[i]);if(logger&&logger.log)logger.log.apply(logger,a);}catch(_e){}}
function toast(m){try{if(ui.toasts&&ui.toasts.showToast)ui.toasts.showToast(String(m));}catch(_e){}log("toast:",m);}
function fbp(){try{if(metro.findByProps)return metro.findByProps.apply(metro,arguments);}catch(_e){}return null;}
function fbs(n){try{if(metro.findByStoreName)return metro.findByStoreName(n);}catch(_e){}return null;}

var PRESETS={

  "desktop":{"label":"Windows Desktop","os":"Windows","browser":"Discord Client","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36","browser_version":"42.9.0","os_version":"10.0.19045","client_build_number":675174,"release_channel":"stable","slot":"desktop","client_version":"1.0.9266","os_arch":"x64","app_arch":"x64","native_build_number":94186,"os_sdk_version":"19045"},
  "windows":{"label":"Windows Desktop","os":"Windows","browser":"Discord Client","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36","browser_version":"42.9.0","os_version":"10.0.19045","client_build_number":675174,"release_channel":"stable","slot":"desktop","client_version":"1.0.9266","os_arch":"x64","app_arch":"x64","native_build_number":94186,"os_sdk_version":"19045"},
  "macos":{"label":"macOS Desktop","os":"Mac OS X","browser":"Discord Client","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36","browser_version":"42.9.0","os_version":"14.5.0","client_build_number":675174,"release_channel":"stable","slot":"desktop","client_version":"1.0.9266","os_arch":"x64","app_arch":"x64","native_build_number":94186,"os_sdk_version":"19045"},
  "linux":{"label":"Linux Desktop","os":"Linux","browser":"Discord Client","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.9.0 Safari/537.36","browser_version":"42.9.0","os_version":"6.5.0","client_build_number":675174,"release_channel":"stable","slot":"desktop","client_version":"1.0.9266","os_arch":"x64","app_arch":"x64","native_build_number":94186,"os_sdk_version":"19045"},
  "web":{"label":"Web","os":"Windows","browser":"Chrome","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36","browser_version":"156.0.0.0","os_version":"10.0.19045","client_build_number":675174,"release_channel":"stable","slot":"web"},
  "browser":{"label":"Web","os":"Windows","browser":"Chrome","device":"","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36","browser_version":"156.0.0.0","os_version":"10.0.19045","client_build_number":675174,"release_channel":"stable","slot":"web"},
  "mobile":{"label":"Android","os":"Android","browser":"Discord Android","device":"Pixel 8","system_locale":"en-US","browser_user_agent":"Discord-Android/351.11;ROM:14;Device:Pixel 8","browser_version":"351.11","os_version":"14","client_build_number":351011,"release_channel":"stable","slot":"mobile","client_version":"351.11"},
  "android":{"label":"Android","os":"Android","browser":"Discord Android","device":"Pixel 8","system_locale":"en-US","browser_user_agent":"Discord-Android/351.11;ROM:14;Device:Pixel 8","browser_version":"351.11","os_version":"14","client_build_number":351011,"release_channel":"stable","slot":"mobile","client_version":"351.11"},
  "phone":{"label":"Phone","os":"Android","browser":"Discord Android","device":"Pixel 8","system_locale":"en-US","browser_user_agent":"Discord-Android/351.11;ROM:14;Device:Pixel 8","browser_version":"351.11","os_version":"14","client_build_number":351011,"release_channel":"stable","slot":"mobile","client_version":"351.11"},
  "ios":{"label":"iOS","os":"iOS","browser":"Discord iOS","device":"iPhone16,2","system_locale":"en-US","browser_user_agent":"Discord/269.16 CFNetwork/1474 Darwin/23.0.0","browser_version":"269.16","os_version":"18.5","client_build_number":269016,"release_channel":"stable","slot":"mobile","client_version":"269.16"},
  "iphone":{"label":"iPhone","os":"iOS","browser":"Discord iOS","device":"iPhone16,2","system_locale":"en-US","browser_user_agent":"Discord/269.16 CFNetwork/1474 Darwin/23.0.0","browser_version":"269.16","os_version":"18.5","client_build_number":269016,"release_channel":"stable","slot":"mobile","client_version":"269.16"},
  "ipad":{"label":"iPad","os":"iOS","browser":"Discord iOS","device":"iPad13,4","system_locale":"en-US","browser_user_agent":"Discord/269.16 CFNetwork/1474 Darwin/23.0.0","browser_version":"269.16","os_version":"18.5","client_build_number":269016,"release_channel":"stable","slot":"mobile","client_version":"269.16"},
  "vr":{"label":"Discord VR","os":"android","browser":"Discord VR","device":"Oculus Quest 3","system_locale":"en-US","browser_user_agent":"DiscordVR/25.0.0 (Android 12; Quest 3)","browser_version":"25.0.0","os_version":"12","client_build_number":23791,"release_channel":"stable","slot":"vr","client_version":"23.7.91"},
  "quest":{"label":"Meta Quest","os":"android","browser":"Discord VR","device":"Oculus Quest 3","system_locale":"en-US","browser_user_agent":"DiscordVR/25.0.0 (Android 12; Quest 3)","browser_version":"25.0.0","os_version":"12","client_build_number":23791,"release_channel":"stable","slot":"vr","client_version":"23.7.91"},
  "quest3":{"label":"Meta Quest 3","os":"android","browser":"Discord VR","device":"Oculus Quest 3","system_locale":"en-US","browser_user_agent":"DiscordVR/25.0.0 (Android 12; Quest 3)","browser_version":"25.0.0","os_version":"12","client_build_number":23791,"release_channel":"stable","slot":"vr","client_version":"23.7.91"},
  "quest2":{"label":"Meta Quest 2","os":"android","browser":"Discord VR","device":"Oculus Quest 2","system_locale":"en-US","browser_user_agent":"DiscordVR/25.0.0 (Android 12; Quest 3)","browser_version":"25.0.0","os_version":"12","client_build_number":23791,"release_channel":"stable","slot":"vr","client_version":"23.7.91"},
  "xbox":{"label":"Xbox","os":"Console","browser":"Discord Embedded","device":"Xbox Series X","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.2486.0 Safari/537.36 Edge/13.10586","browser_version":"","os_version":"Xbox","client_build_number":675174,"release_channel":"stable","slot":"embedded","client_version":"1.0.9266"},
  "playstation":{"label":"PlayStation","os":"Console","browser":"Discord Embedded","device":"PlayStation 5","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (PlayStation 5 3.11) AppleWebKit/605.1.15 (KHTML, like Gecko)","browser_version":"","os_version":"PS5","client_build_number":4440,"release_channel":"stable","slot":"embedded","client_version":"0.0.8"},
  "ps":{"label":"PlayStation","os":"Console","browser":"Discord Embedded","device":"PlayStation 5","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (PlayStation 5 3.11) AppleWebKit/605.1.15 (KHTML, like Gecko)","browser_version":"","os_version":"PS5","client_build_number":4440,"release_channel":"stable","slot":"embedded","client_version":"0.0.8"},
  "console":{"label":"Console","os":"Console","browser":"Discord Embedded","device":"Xbox Series X","system_locale":"en-US","browser_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox Series X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.2486.0 Safari/537.36 Edge/13.10586","browser_version":"","os_version":"Xbox","client_build_number":675174,"release_channel":"stable","slot":"embedded","client_version":"1.0.9266"}

};
var ORDER=["desktop", "windows", "macos", "linux", "web", "browser", "mobile", "android", "phone", "ios", "iphone", "ipad", "vr", "quest", "quest3", "quest2", "xbox", "playstation", "ps", "console"];
var VALID={desktop:1,web:1,mobile:1,embedded:1,vr:1};
var CAPABILITIES=16381;
var STATS={identifies:0,reconnects:0,sessionFixes:0};
var unpatches=[],graceUntil=0,pendingRespoof=false,bootDone=false,lastReconnectAt=0,lastSessionSig="",sessionToastAt=0;
/* fade multispoof.py — extra gateway sessions, max 3 (mobile-safe), READY stagger */
var MAX_SATS=3, STAGGER_MS=3500, READY_TIMEOUT_MS=22000, SAT_MAX_RETRY=2;
var satellites=[];
var multiRunning=false;
var multiStatus="";
var multiGen=0;
var ALIASES={pc:"desktop",win:"windows",mac:"macos",browser:"web",website:"web",phone:"mobile",android:"android",iphone:"ios",ps:"playstation",ps5:"playstation",xbox:"xbox",quest:"vr",quest2:"quest2",quest3:"quest3"};

var launchId=null,launchSig=null,hbSession=null,installId=null;
var M={React:null,RN:null,Forms:null,GatewayStore:null,SuperProps:null,Http:null,ActionSheet:null,Dispatcher:null,WSClass:null,NativeWS:null,SessionsStore:null,PresenceStore:null,UserStore:null,Auth:null};

function keep(u){if(typeof u==="function")unpatches.push(u);}
function uuid(){try{if(typeof crypto!=="undefined"&&crypto.randomUUID)return crypto.randomUUID();}catch(_e){}return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==="x"?r:(r&0x3|0x8)).toString(16);});}
function ensureIds(){try{if(!storage.client_launch_id)storage.client_launch_id=uuid();if(!storage.launch_signature)storage.launch_signature=uuid();if(!storage.client_heartbeat_session_id)storage.client_heartbeat_session_id=uuid();if(!storage.installation_id)storage.installation_id=uuid();launchId=storage.client_launch_id;launchSig=storage.launch_signature;hbSession=storage.client_heartbeat_session_id;installId=storage.installation_id;}catch(_e){launchId=uuid();launchSig=uuid();hbSession=uuid();installId=uuid();}}
function ensure(){
  /* idempotent; safe for Settings — only writes missing keys */
  try{
    if(typeof storage.profile!=="string"||!PRESETS[storage.profile])storage.profile="vr";
    if(!Array.isArray(storage.multiKeys))storage.multiKeys=["vr","mobile"];
    if(typeof storage.multiOn!=="boolean")storage.multiOn=false;
    if(typeof storage.buildNumber!=="number")storage.buildNumber=0;
    if(typeof storage.locale!=="string")storage.locale="en-US";
    if(typeof storage.timezone!=="string")storage.timezone="America/New_York";
  }catch(_e){}
  ensureIds();
}
function ensureOnce(){if(defaultsInited)return;defaultsInited=true;ensure();}
function activePreset(){ensure();return PRESETS[storage.profile]||PRESETS.vr;}
/* read-only — safe inside Settings render (no storage writes) */
function peekProfile(){try{var k=storage.profile;return(typeof k==="string"&&PRESETS[k])?k:"vr";}catch(_e){return"vr";}}
function peekPreset(){return PRESETS[peekProfile()]||PRESETS.vr||{label:"?",slot:"desktop",client_build_number:0};}
function peekSlot(){var s=peekPreset().slot;return(VALID&&VALID[s])?s:"desktop";}
function activeSlot(){var s=activePreset().slot;return VALID[s]?s:"vr";}

function fullProps(preset){
  var p={},k;for(k in preset)if(Object.prototype.hasOwnProperty.call(preset,k)&&k!=="label"&&k!=="slot")p[k]=preset[k];
  p.system_locale=storage.locale||p.system_locale||"en-US";
  p.referrer=p.referrer||"";p.referring_domain=p.referring_domain||"";
  p.referrer_current="";p.referring_domain_current="";
  p.client_event_source=null;p.has_client_mods=false;p.client_app_state="focused";
  if(storage.buildNumber>0)p.client_build_number=Number(storage.buildNumber);
  p.client_launch_id=launchId||uuid();p.launch_signature=launchSig||uuid();
  p.client_heartbeat_session_id=hbSession||uuid();p.installation_id=installId||uuid();
  p.$os=p.os;p.$browser=p.browser;p.$device=p.device||"";
  return p;
}
function props(){return fullProps(activePreset());}
function b64(o){var s=JSON.stringify(o);try{return btoa(unescape(encodeURIComponent(s)));}catch(_e){try{return btoa(s);}catch(_e2){return"";}}}

function injectOp2(data){
  if(!data||typeof data!=="object")return data;
  if(data.op!==2&&data.op!=="2")return data;
  if(_injecting)return data;
  try{
    _injecting=true;
    var pr=props(),d={},src=data.d||{},k;
    for(k in src)if(Object.prototype.hasOwnProperty.call(src,k))d[k]=src[k];
    d.properties=pr;d.client_properties=pr;
    if(d.capabilities==null)d.capabilities=CAPABILITIES;
    var out={};for(k in data)if(Object.prototype.hasOwnProperty.call(data,k))out[k]=data[k];
    out.d=d;STATS.identifies++;
    try{storage.lastIdentify=pr.browser+" / "+(pr.device||pr.os)+" build="+pr.client_build_number;}catch(_e){}
    log("IDENTIFY #"+STATS.identifies,"browser="+pr.browser,"os="+pr.os,"device="+(pr.device||"-"),"build="+pr.client_build_number,"→"+activeSlot());
    pendingRespoof=false;
    setTimeout(function(){applyLocalPlatform();},250);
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
      if(f!==p){
        /* use native stringify — never re-enter patched JSON.stringify */
        var sfn=(typeof _nativeStringify==="function")?_nativeStringify:JSON.stringify.bind(JSON);
        return sfn(f);
      }
    }
  }catch(_e){}
  return str;
}
function injectLoose(a0,a1){
  try{
    if(a0===2||a0==="2"){if(a1&&typeof a1==="object"){var pr=props();a1.properties=pr;a1.client_properties=pr;if(a1.capabilities==null)a1.capabilities=CAPABILITIES;STATS.identifies++;log("IDENTIFY loose #"+STATS.identifies,pr.browser);pendingRespoof=false;setTimeout(applyLocalPlatform,200);return [a0,a1];}}
    if(a0&&typeof a0==="object"&&(a0.op===2||a0.op==="2"))return [injectOp2(a0),a1];
    if(typeof a0==="string")return [injectStr(a0),a1];
  }catch(_e){}
  return [a0,a1];
}

function rewriteSession(session){
  if(!session||typeof session!=="object")return session;
  var slot=activeSlot(),p=activePreset();
  var ci=session.clientInfo||session.client_info||{};
  var next={},k;for(k in ci)if(Object.prototype.hasOwnProperty.call(ci,k))next[k]=ci[k];
  next.client=slot;next.os=String(p.os||"").toLowerCase();
  try{session.clientInfo=next;session.client_info=next;}catch(_e){return session;}
  STATS.sessionFixes++;return session;
}
function rewriteSessionsMap(sessions){
  if(!sessions)return sessions;
  try{
    if(Array.isArray(sessions)){for(var i=0;i<sessions.length;i++)rewriteSession(sessions[i]);return sessions;}
    if(typeof sessions==="object"){var keys=Object.keys(sessions);for(var j=0;j<keys.length;j++)rewriteSession(sessions[keys[j]]);return sessions;}
  }catch(e){log("rewriteSessions",String(e));}
  return sessions;
}
var applyLocalBusy=false,applyLocalLast=0;
function applyLocalPlatform(){
  var _now=Date.now();if(_now-lastApplyAt<400)return;lastApplyAt=_now;
  var _n=Date.now();
  if(applyLocalBusy||_n-applyLocalLast<400)return;
  applyLocalBusy=true;applyLocalLast=_n;
  try{
    var slot=activeSlot();
    if(M.SessionsStore&&typeof M.SessionsStore.getSessions==="function")try{rewriteSessionsMap(M.SessionsStore.getSessions());}catch(_e){}
    try{var st=M.SessionsStore&&M.SessionsStore.getState&&M.SessionsStore.getState();if(st&&st.sessions)rewriteSessionsMap(st.sessions);}catch(_e2){}
    var me=null;try{if(M.UserStore&&M.UserStore.getCurrentUser){var u=M.UserStore.getCurrentUser();if(u)me=u.id;}}catch(_e3){}
    if(M.PresenceStore&&me){try{var status=(typeof M.PresenceStore.getStatus==="function"&&M.PresenceStore.getStatus(me))||"online";var state=M.PresenceStore.getState&&M.PresenceStore.getState();if(state&&state.clientStatuses){var cur=state.clientStatuses[me]||{},next={},ck;for(ck in cur)if(Object.prototype.hasOwnProperty.call(cur,ck))next[ck]=cur[ck];next[slot]=status;state.clientStatuses[me]=next;}}catch(_e4){}}
    try{if(M.Dispatcher&&typeof M.Dispatcher.dispatch==="function")M.Dispatcher.dispatch({type:"PRESENCE_UPDATES",updates:[]});}catch(_e5){}
    log("applyLocalPlatform slot="+slot+" fixes="+STATS.sessionFixes);
  }catch(e){log("applyLocalPlatform",String(e));}
  finally{applyLocalBusy=false;}
}

function stamp(){var pr=props();try{var mod=M.SuperProps;if(mod){try{if("superProperties" in mod)mod.superProperties=pr;}catch(_e){}try{if("_superProperties" in mod)mod._superProperties=pr;}catch(_e2){}try{if("clientProperties" in mod)mod.clientProperties=pr;}catch(_e3){}}}catch(_e4){}try{storage._forced_props=pr;}catch(_e5){}}
function wipe(){try{var store=M.GatewayStore;if(!store)return;try{if(typeof store.setSessionId==="function")store.setSessionId(null);}catch(_e){}["sessionId","sessionID","_sessionId","session_id","_session_id","seq","sequence","_sequence","resumeUrl","_resumeUrl","resume_gateway_url","_resume_gateway_url"].forEach(function(k){try{if(k in store)store[k]=null;}catch(_e2){}});var sock=null;try{if(typeof store.getSocket==="function")sock=store.getSocket();}catch(_e3){}if(sock){["sessionId","sessionID","_sessionId","session_id","seq","sequence","_sequence","resumeUrl","_resumeUrl"].forEach(function(k){try{if(k in sock)sock[k]=null;}catch(_e4){}});try{if(sock._state){sock._state.sessionId=null;sock._state.seq=0;}}catch(_e5){}}}catch(_e6){}}

function forceReconnect(reason){
  var now=Date.now();
  if(now-lastReconnectAt<5000){log("reconnect rate-limit");return false;}
  lastReconnectAt=now;
  try{STATS.reconnects++;}catch(_e){}
  try{stamp();}catch(_e2){}
  try{wipe();}catch(_e3){}
  try{stamp();}catch(_e4){}
  graceUntil=now+10000;
  pendingRespoof=true;
  try{
    resolveModules();
    var store=M.GatewayStore,sock=null,closed=false;
    try{if(store&&typeof store.getSocket==="function")sock=store.getSocket();}catch(_e5){}
    if(sock){
      try{
        var ws=sock.webSocket||sock._ws||sock.ws;
        if(ws&&typeof ws.close==="function"){
          var rs=ws.readyState;
          if(rs!==2&&rs!==3){
            try{ws.close(1000,"spoof");closed=true;}catch(_e6){
              try{ws.close();closed=true;}catch(_e7){}
            }
          }
        }
      }catch(_e8){}
      if(!closed){
        try{if(typeof sock.close==="function"){sock.close();closed=true;}}catch(_e9){}
      }
    }
    /* last resort: native WS module not required */
    log("reconnect",reason||"",closed?"closed":"no-socket");
  }catch(e){log("forceReconnect",String(e&&e.message||e));}
  setTimeout(function(){try{rearmAfterConnect();}catch(_e){}},800);
  setTimeout(function(){try{applyLocalPlatform();}catch(_e){}},1200);
  return true;
}


function statusLine(){
  try{
    var p=peekPreset();
    return p.label+" → "+(p.slot||"?")+" · build "+(p.client_build_number||"?")
      +" · ID "+(STATS&&STATS.identifies||0)+" · RC "+(STATS&&STATS.reconnects||0)
      +(multiRunning?(" · multi "+(multiStatus||"on")):"");
  }catch(_e){return "Spoofer";}
}

function normKey(k){k=String(k||"").toLowerCase().trim();return ALIASES[k]||k;}

function getAuthToken(){
  try{resolveModules();if(M.Auth&&typeof M.Auth.getToken==="function"){var t=M.Auth.getToken();if(t&&String(t).length>20)return String(t).replace(/^Bot\s+/i,"").trim();}}catch(_e){}
  try{var m=fbp("getToken");if(m&&typeof m.getToken==="function"){var t2=m.getToken();if(t2&&String(t2).length>20)return String(t2).replace(/^Bot\s+/i,"").trim();}}catch(_e2){}
  try{var m2=fbp("getToken","login");if(m2&&m2.getToken){var t3=m2.getToken();if(t3)return String(t3).replace(/^Bot\s+/i,"").trim();}}catch(_e3){}
  return "";
}

function propsFromPreset(p){
  if(!p)return null;
  var out={},k;
  for(k in p)if(Object.prototype.hasOwnProperty.call(p,k)&&k!=="label"&&k!=="slot")out[k]=p[k];
  out.system_locale=storage.locale||out.system_locale||"en-US";
  out.referrer="";out.referring_domain="";out.referrer_current="";out.referring_domain_current="";
  out.client_event_source=null;out.has_client_mods=false;out.client_app_state="focused";
  if(Number(storage.buildNumber)>0)out.client_build_number=Number(storage.buildNumber);
  else if(!out.client_build_number)out.client_build_number=675174;
  out.client_launch_id=uuid();
  out.launch_signature=uuid();
  out.client_heartbeat_session_id=uuid();
  out.installation_id=uuid();
  out.$os=out.os;out.$browser=out.browser;out.$device=out.device||"";
  return out;
}

function stopSatellite(sat){
  if(!sat)return;
  try{sat.stop=true;}catch(_e){}
  try{if(sat.hbTimer){clearInterval(sat.hbTimer);sat.hbTimer=null;}}catch(_e2){}
  try{
    if(sat.ws){
      try{sat.ws.onopen=null;sat.ws.onclose=null;sat.ws.onerror=null;sat.ws.onmessage=null;}catch(_e3){}
      try{if(sat.ws.readyState===0||sat.ws.readyState===1)sat.ws.close(1000,"stop");}catch(_e4){}
      sat.ws=null;
    }
  }catch(_e5){}
  sat.alive=false;sat.ready=false;
}

function stopAllMulti(reason){
  multiRunning=false;
  multiGen++;
  var old=satellites.slice();
  satellites=[];
  for(var i=0;i<old.length;i++)stopSatellite(old[i]);
  multiStatus="stopped"+(reason?" · "+reason:"");
  try{storage.multiOn=false;}catch(_e){}
  log("multispoof stop",reason||"");
  toast("multispoof stopped");
}

function liveLabels(){
  return satellites.filter(function(s){return s&&s.alive;}).map(function(s){return s.label;});
}

function startSatellite(key, retryCount, gen){
  retryCount=retryCount||0;
  gen=gen==null?multiGen:gen;
  return new Promise(function(resolve){
    if(!multiRunning||gen!==multiGen){resolve({ok:false,error:"aborted"});return;}
    var preset=PRESETS[key];
    if(!preset){resolve({ok:false,error:"unknown "+key});return;}
    var token=getAuthToken();
    if(!token){resolve({ok:false,error:"no token"});return;}

    var pr=propsFromPreset(preset);
    var label=preset.label||key;
    var sat={key:key,label:label,ws:null,hbTimer:null,alive:false,ready:false,stop:false,retries:retryCount,gen:gen};
    satellites.push(sat);

    var settled=false;
    function finish(ok,err){
      if(settled)return;
      settled=true;
      if(!ok){
        stopSatellite(sat);
        satellites=satellites.filter(function(s){return s!==sat;});
      }
      resolve({ok:!!ok,error:err,label:label,key:key});
    }

    var url="wss://gateway.discord.gg/?v=9&encoding=json";
    var ws;
    try{ws=new WebSocket(url);}catch(e){finish(false,String(e));return;}
    sat.ws=ws;
    var hbMs=41250;

    ws.onopen=function(){log("sat open",label);};
    ws.onerror=function(){if(!sat.ready)finish(false,"ws error");};
    ws.onclose=function(){
      sat.alive=false;
      try{if(sat.hbTimer){clearInterval(sat.hbTimer);sat.hbTimer=null;}}catch(_e){}
      if(sat.stop||!multiRunning||gen!==multiGen)return;
      if((sat.retries|0)>=SAT_MAX_RETRY){
        log("sat give up",label);
        satellites=satellites.filter(function(s){return s!==sat;});
        multiStatus=liveLabels().length?("live: "+liveLabels().join(", ")):"none live";
        return;
      }
      satellites=satellites.filter(function(s){return s!==sat;});
      setTimeout(function(){
        if(!multiRunning||gen!==multiGen)return;
        startSatellite(key,(sat.retries|0)+1,gen);
      },2500);
    };
    ws.onmessage=function(ev){
      if(sat.stop||gen!==multiGen)return;
      var data;
      try{data=JSON.parse(typeof ev.data==="string"?ev.data:"");}catch(_e){return;}
      if(!data||typeof data!=="object")return;
      var op=data.op,tname=data.t;
      if(op===10){
        hbMs=Number((data.d&&data.d.heartbeat_interval)||41250);
        var identify={op:2,d:{
          token:token,
          capabilities:CAPABILITIES,
          properties:pr,
          compress:false,
          presence:{status:"online",since:0,activities:[],afk:false},
          client_state:{guild_versions:{}}
        }};
        try{ws.send(JSON.stringify(identify));log("sat IDENTIFY",label,pr.browser,pr.os);}catch(e){finish(false,String(e));return;}
        try{if(sat.hbTimer)clearInterval(sat.hbTimer);}catch(_e){}
        sat.hbTimer=setInterval(function(){
          if(sat.stop||!ws||ws.readyState!==1||gen!==multiGen)return;
          try{ws.send(JSON.stringify({op:1,d:null}));}catch(_e2){}
        }, Math.max(15000, Math.floor(hbMs*0.85)));
        return;
      }
      if(op===1){try{ws.send(JSON.stringify({op:1,d:null}));}catch(_e){}return;}
      if(op===7||op===9){try{ws.close();}catch(_e){}return;}
      if(tname==="READY"){
        sat.alive=true;sat.ready=true;
        log("sat READY",label);
        multiStatus="live: "+liveLabels().join(", ");
        finish(true);
      }
    };

    setTimeout(function(){
      if(!sat.ready){
        try{if(ws&&ws.readyState<=1)ws.close();}catch(_e){}
        finish(false,"READY timeout");
      }
    }, READY_TIMEOUT_MS);
  });
}

async function startMulti(keys){
  stopAllMulti("restart");
  multiRunning=true;
  multiGen++;
  var gen=multiGen;
  multiStatus="starting…";
  var normed=[],seen={};
  for(var i=0;i<(keys||[]).length;i++){
    var k=normKey(keys[i]);
    if(PRESETS[k]&&!seen[k]){seen[k]=1;normed.push(k);}
  }
  normed=normed.slice(0,MAX_SATS);
  if(!normed.length){
    multiRunning=false;multiStatus="no platforms";toast("pick platforms for multi");return [];
  }
  try{storage.multiKeys=normed;}catch(_e){}
  toast("multispoof · "+normed.join(", "));
  var live=[];
  for(var j=0;j<normed.length;j++){
    if(!multiRunning||gen!==multiGen)break;
    var res=await startSatellite(normed[j],0,gen);
    if(res&&res.ok)live.push(res.label||normed[j]);
    else log("sat fail",normed[j],res&&res.error);
    if(j<normed.length-1&&multiRunning&&gen===multiGen)
      await new Promise(function(r){setTimeout(r,STAGGER_MS);});
  }
  if(gen!==multiGen)return live;
  multiStatus=live.length?("live: "+live.join(", ")):"none stayed up";
  try{storage.multiOn=!!live.length;}catch(_e2){}
  toast(multiStatus+(live.length?" — Devices":""));
  return live;
}

function toggleMultiKey(key){
  ensure();
  key=normKey(key);
  if(!PRESETS[key])return;
  var arr=Array.isArray(storage.multiKeys)?storage.multiKeys.slice():[];
  var ix=arr.indexOf(key);
  if(ix>=0)arr.splice(ix,1);
  else{
    if(arr.length>=MAX_SATS){toast("max "+MAX_SATS+" · stop one first");return;}
    arr.push(key);
  }
  try{storage.multiKeys=arr;}catch(_e){}
}

function setProfile(key){
  if(!PRESETS[key])return;
  try{storage.profile=key;}catch(_e){}
  try{stamp();applyLocalPlatform();}catch(_e2){}
  toast("Spoofer → "+PRESETS[key].label+" ["+PRESETS[key].slot+"]");
  /* soft reconnect — longer delay so UI doesn't die mid-navigation */
  setTimeout(function(){
    try{forceReconnect("profile");}catch(e){log("setProfile reconnect",String(e));}
  },900);
}

function restHeaders(base){
  var pr=props(),h={},k,old=base||{};
  for(k in old)if(Object.prototype.hasOwnProperty.call(old,k))h[k]=old[k];
  h["User-Agent"]=pr.browser_user_agent||h["User-Agent"]||"";
  h["Accept"]=h["Accept"]||"*/*";
  h["Accept-Language"]=(pr.system_locale||"en-US")+",en;q=0.9";
  h["Origin"]=h["Origin"]||"https://discord.com";
  h["Referer"]=h["Referer"]||"https://discord.com/channels/@me";
  h["X-Discord-Locale"]=pr.system_locale||"en-US";
  h["X-Discord-Timezone"]=storage.timezone||"America/New_York";
  h["X-Super-Properties"]=b64(pr);
  h["X-Debug-Options"]="bugReporterEnabled";
  h["X-Installation-Id"]=pr.installation_id||installId||"";
  h["X-RateLimit-Precision"]="millisecond";
  try{h["X-Context-Properties"]=b64({});}catch(_e){}
  return h;
}

function resolveModules(){
  try{M.React=(metro.common&&metro.common.React)||fbp("useState","useEffect","createElement");}catch(_e){}
  try{M.RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView");}catch(_e2){}
  try{M.Forms=(ui.components&&ui.components.Forms)||fbp("FormSection","FormRow")||fbp("FormRow","FormSwitch");}catch(_e3){}
  try{M.GatewayStore=fbs("GatewayConnectionStore")||fbp("getSocket","isConnected")||fbp("getSocket","disconnect")||fbp("getSocket","connect","disconnect");}catch(_e4){}
  try{M.SuperProps=fbp("getSuperProperties","getSuperPropertiesBase64")||fbp("getSuperProperties")||fbp("getClientProperties");}catch(_e5){}
  try{M.Http=fbp("get","post","put","patch","del")||fbp("get","post","put");}catch(_e6){}
  try{M.ActionSheet=fbp("showSimpleActionSheet");}catch(_e7){}
  try{M.Dispatcher=(metro.common&&metro.common.FluxDispatcher)||(vendetta.metro&&vendetta.metro.common&&vendetta.metro.common.FluxDispatcher)||fbp("dispatch","subscribe")||fbp("dirtyDispatch")||fbp("subscribe","unsubscribe","dispatch");}catch(_e8){}
  try{M.WSClass=fbp("OPEN","CLOSING","CONNECTING")||fbp("OPEN","CLOSED","CONNECTING");}catch(_e9){}
  try{var NM=null;if(M.RN&&M.RN.NativeModules)NM=M.RN.NativeModules;if(!NM){var rn=fbp("NativeModules","Platform");if(rn)NM=rn.NativeModules;}if(NM)M.NativeWS=NM.WebSocketModule||NM.NativeWebSocketModule||NM.WebsocketModule||null;}catch(_e10){}
  try{M.SessionsStore=fbs("SessionsStore")||fbp("getSessions")||fbp("getSessionId","getSessions");}catch(_e11){}
  try{M.PresenceStore=fbs("PresenceStore")||fbp("getStatus","getClientStatus")||fbp("getClientStatus","isMobileOnline");}catch(_e12){}
  try{M.UserStore=fbs("UserStore")||fbp("getCurrentUser","getUser");}catch(_e13){}
  try{M.Auth=fbs("AuthenticationStore")||fbp("getToken")||fbp("getToken","getId");}catch(_e14){}
  log("mods GW="+!!M.GatewayStore+" NWS="+!!M.NativeWS+" Sess="+!!M.SessionsStore+" Super="+!!M.SuperProps+" Http="+!!M.Http);
}

function safeWrapSend(orig,kind){
  return function(){
    var args=arguments;
    try{
      if(kind==="native"){if(args.length>=2&&typeof args[1]==="string")return orig.call(this,args[0],injectStr(args[1]));}
      else if(kind==="ws"){if(args.length>=1){if(typeof args[0]==="string")return orig.call(this,injectStr(args[0]));if(args[0]&&typeof args[0]==="object"&&(args[0].op===2||args[0].op==="2"))return orig.call(this,injectOp2(args[0]));}}
      else if(kind==="sock"){var pair=injectLoose(args[0],args[1]);if(args.length>=2||pair[1]!==undefined)return orig.call(this,pair[0],pair[1]);return orig.call(this,pair[0]);}
    }catch(e){log("wrap "+kind,String(e));}
    return orig.apply(this,args);
  };
}
function ensureSocketPatch(sock){
  if(!sock||typeof sock.send!=="function")return false;
  if(sock.__spoofer)return true;
  try{sock.send=safeWrapSend(sock.send.bind(sock),"sock");sock.__spoofer=true;log("socket patched");return true;}catch(e){log("socket patch fail",String(e));return false;}
}
function rearmAfterConnect(){
  try{
    resolveModules();
    var store=M.GatewayStore;
    if(store&&typeof store.getSocket==="function")ensureSocketPatch(store.getSocket());
    applyLocalPlatform();
  }catch(e){log("rearm",String(e));}
}
function patchNative(){
  if(!M.NativeWS||typeof M.NativeWS.send!=="function")return false;
  if(M.NativeWS.__spoofer)return true;
  var o=M.NativeWS.send.bind(M.NativeWS);
  M.NativeWS.send=function(){
    var args=arguments;
    try{
      /* RN: send(socketId, data) or send(data) */
      if(args.length>=2&&typeof args[1]==="string")return o(args[0],injectStr(args[1]));
      if(args.length>=1&&typeof args[0]==="string")return o(injectStr(args[0]));
      /* leave binary alone */
    }catch(e){log("native send",String(e));}
    return o.apply(M.NativeWS,args);
  };
  M.NativeWS.__spoofer=true;
  keep(function(){try{M.NativeWS.send=o;delete M.NativeWS.__spoofer;}catch(_e){}});
  return true;
}
function patchWSProto(WS){if(!WS||!WS.prototype||typeof WS.prototype.send!=="function")return false;var o=WS.prototype.send;WS.prototype.send=safeWrapSend(o,"ws");keep(function(){WS.prototype.send=o;});return true;}
function patchGateway(){
  var store=M.GatewayStore;if(!store)return false;
  if(typeof store.getSocket==="function"){var orig=store.getSocket.bind(store);store.getSocket=function(){var sock=orig.apply(this,arguments);try{ensureSocketPatch(sock);}catch(_e){}return sock;};keep(function(){store.getSocket=orig;});}
  ["send","sendIdentify","identify"].forEach(function(fn){if(typeof store[fn]!=="function")return;try{var u=patcher.before(fn,store,function(args){try{if(!args)return;var pair=injectLoose(args[0],args[1]);args[0]=pair[0];if(pair[1]!==undefined)args[1]=pair[1];}catch(_e){}});if(u)keep(u);}catch(_e2){}});
  return true;
}
function patchSuper(){
  var mod=M.SuperProps;if(!mod)return;
  if(typeof mod.getSuperProperties==="function"){var o1=mod.getSuperProperties;mod.getSuperProperties=function(){return props();};keep(function(){mod.getSuperProperties=o1;});}
  if(typeof mod.getSuperPropertiesBase64==="function"){var o2=mod.getSuperPropertiesBase64;mod.getSuperPropertiesBase64=function(){return b64(props());};keep(function(){mod.getSuperPropertiesBase64=o2;});}
  if(typeof mod.getClientProperties==="function"){var o3=mod.getClientProperties;mod.getClientProperties=function(){return props();};keep(function(){mod.getClientProperties=o3;});}
}
function patchHttp(){
  var Http=M.Http;if(!Http)return;
  ["get","post","put","patch","del","delete"].forEach(function(m){
    if(typeof Http[m]!=="function")return;
    try{var u=patcher.before(m,Http,function(args){try{if(!args||!args.length)return;var optIdx=typeof args[0]==="string"?1:0;if(!args[optIdx]||typeof args[optIdx]!=="object"){if(optIdx===1)args[1]={headers:{}};else return;}args[optIdx].headers=restHeaders(args[optIdx].headers||{});}catch(_e){}});if(u)keep(u);}catch(_e2){}
  });
}
function patchJson(){var orig=_nativeStringify||JSON.stringify.bind(JSON);_nativeStringify=orig;JSON.stringify=function(value){try{if(!_injecting&&value&&typeof value==="object"&&(value.op===2||value.op==="2")&&value.d&&typeof value.d==="object"&&value.d.token)value=injectOp2(value);}catch(_e){}return orig.apply(this,arguments);};keep(function(){JSON.stringify=orig;});}
function patchSessionsStore(){
  var store=M.SessionsStore;if(!store)return;
  if(typeof store.getSessions==="function"){var orig=store.getSessions.bind(store);store.getSessions=function(){var s=orig.apply(this,arguments);try{return rewriteSessionsMap(s);}catch(_e){return s;}};keep(function(){store.getSessions=orig;});}
  if(typeof store.getSession==="function"){var origS=store.getSession.bind(store);store.getSession=function(){var s=origS.apply(this,arguments);try{return rewriteSession(s);}catch(_e){return s;}};keep(function(){store.getSession=origS;});}
}
function patchPresenceStore(){
  var store=M.PresenceStore;if(!store)return;
  if(typeof store.getClientStatus==="function"){
    var orig=store.getClientStatus.bind(store);
    store.getClientStatus=function(userId){
      var st=orig(userId);
      try{var me=M.UserStore&&M.UserStore.getCurrentUser&&M.UserStore.getCurrentUser();if(me&&String(userId)===String(me.id)){var slot=activeSlot();var status=(typeof store.getStatus==="function"&&store.getStatus(userId))||"online";var next={};if(st&&typeof st==="object"){var k;for(k in st)if(Object.prototype.hasOwnProperty.call(st,k))next[k]=st[k];}next[slot]=status;return next;}}catch(_e){}
      return st;
    };
    keep(function(){store.getClientStatus=orig;});
  }
}
function patchDispatcher(){
  var D=M.Dispatcher;if(!D||typeof D.subscribe!=="function")return;
  function onS(){setTimeout(applyLocalPlatform,50);}
  try{var u1=D.subscribe("SESSIONS_REPLACE",onS);if(typeof u1==="function")keep(u1);}catch(_e){}
  try{var u2=D.subscribe("CONNECTION_OPEN",function(){setTimeout(rearmAfterConnect,50);setTimeout(applyLocalPlatform,200);});if(typeof u2==="function")keep(u2);}catch(_e2){}
  try{var u3=D.subscribe("CONNECTION_RESUMED",function(){
    /* RESUME skips properties — only force IDENTIFY if still pending and past grace */
    if(!pendingRespoof){setTimeout(applyLocalPlatform,100);return;}
    if(Date.now()<graceUntil)return;
    log("resumed while pendingRespoof — force IDENTIFY once");
    pendingRespoof=false;
    setTimeout(function(){forceReconnect("resume");},500);
  });if(typeof u3==="function")keep(u3);}catch(_e3){}
  try{var u4=D.subscribe("SESSIONS_REPLACE",function(action){try{
    var sessions=[];
    if(action){
      if(Array.isArray(action))sessions=action;
      else if(Array.isArray(action.sessions))sessions=action.sessions;
      else if(Array.isArray(action.d))sessions=action.d;
      else if(action.d&&Array.isArray(action.d.sessions))sessions=action.d.sessions;
      else if(action.sessionData)sessions=Array.isArray(action.sessionData)?action.sessionData:Object.values(action.sessionData||{});
      else if(action.user_sessions)sessions=Array.isArray(action.user_sessions)?action.user_sessions:Object.values(action.user_sessions||{});
      else if(action.d&&typeof action.d==="object"&&!Array.isArray(action.d))sessions=Object.values(action.d);
    }
    rewriteSessionsMap(sessions);
    try{if(M.SessionsStore&&M.SessionsStore.getSessions)rewriteSessionsMap(M.SessionsStore.getSessions());}catch(_eG){}
    var bits=[];for(var i=0;i<sessions.length;i++){var s=sessions[i]||{},ci=s.clientInfo||s.client_info||{};bits.push(String(ci.client||"?")+"/"+String(ci.os||"?"));}
    var sig=bits.slice(0,5).join("|");var now=Date.now();if(bits.length&&sig!==lastSessionSig&&now-sessionToastAt>10000){lastSessionSig=sig;sessionToastAt=now;toast("Sessions: "+bits.slice(0,5).join(" · "));}
    else setTimeout(applyLocalPlatform,100);
  }catch(_e4){}});if(typeof u4==="function")keep(u4);}catch(_e5){}
}

function openPicker(){
  try{ensure();}catch(_e){}
  var options=[];
  for(var i=0;i<ORDER.length;i++){(function(key){var pr=PRESETS[key];if(!pr)return;options.push({label:(storage.profile===key?"✓ ":"")+pr.label+" → "+pr.slot,onPress:function(){setProfile(key);}});})(ORDER[i]);}
  try{if(M.ActionSheet&&M.ActionSheet.showSimpleActionSheet){M.ActionSheet.showSimpleActionSheet({header:{title:"Spoofer — "+(storage.profile||"vr")},options:options});return true;}}catch(e){log("sheet",String(e));}
  toast("Active: "+activePreset().label+" ["+activeSlot()+"] · open settings list");return false;
}

function onLoad(){
  try{
    ensureOnce();resolveModules();
    patchNative();patchWSProto(M.WSClass);
    try{if(typeof WebSocket!=="undefined")patchWSProto(WebSocket);}catch(_e){}
    patchGateway();patchSuper();patchHttp();patchJson();
    patchSessionsStore();patchPresenceStore();patchDispatcher();
    try{var _s=M.GatewayStore&&M.GatewayStore.getSocket&&M.GatewayStore.getSocket();ensureSocketPatch(_s);}catch(_eS){}
    stamp();applyLocalPlatform();
    /* late resolve — GatewayStore sometimes null at enable */
    setTimeout(function(){
      if(!M.GatewayStore){log("late resolve");resolveModules();patchGateway();patchSessionsStore();patchPresenceStore();patchDispatcher();}
      rearmAfterConnect();
    },2500);
    var p=activePreset();
    log("5.4.0 onLoad",p.label,p.slot,"build="+p.client_build_number);
    toast("Spoofer 5.4.0 · "+p.label+" ["+p.slot+"]");
    /* fade on_ready: one boot reconnect so spoof is live without manual pick */
    if(!bootDone){
      bootDone=true;
      setTimeout(function(){try{if(STATS.identifies===0)forceReconnect("boot");}catch(_e){}},3500);
      /* retry once if gateway was not ready */
      setTimeout(function(){try{if(STATS.identifies===0){log("boot retry");forceReconnect("boot-retry");}}catch(_e){}},9000);
    }
    setTimeout(applyLocalPlatform,2000);
    setTimeout(applyLocalPlatform,6000);
    setTimeout(function(){toast(STATS.identifies?"IDENTIFY x"+STATS.identifies+" · "+activeSlot()+" · build "+(activePreset().client_build_number||"?"):"Armed · open settings → pick device");},4500);
  }catch(e){log("onLoad",String(e&&e.message?e.message:e));try{toast("Spoofer 5.4.0 loaded (partial)");}catch(_e){}}
}
function onUnload(){try{stopAllMulti("unload");}catch(_e0){}for(var i=0;i<unpatches.length;i++){try{unpatches[i]();}catch(_e){}}unpatches.length=0;pendingRespoof=false;bootDone=false;log("onUnload id="+STATS.identifies+" rc="+STATS.reconnects);}

function Settings(){
  try{
    if(!M.React){try{M.React=(metro.common&&metro.common.React)||fbp("useState","useEffect","createElement");}catch(_e){}}
    if(!M.RN){try{M.RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView");}catch(_e2){}}
    if(!M.Forms){try{M.Forms=(ui.components&&ui.components.Forms)||fbp("FormSection","FormRow","FormSwitch","FormInput")||fbp("FormRow","FormSwitch");}catch(_e3){}}
    if(!M.ActionSheet){try{M.ActionSheet=fbp("showSimpleActionSheet");}catch(_e4){}}
    try{if(vendetta.storage&&vendetta.storage.useProxy)vendetta.storage.useProxy(storage);}catch(_e){}
    var React=M.React,RN=M.RN,Forms=M.Forms;
    if(!React||!React.createElement)return null;

    var cur,label,slot,build,h;
    try{
      cur=peekProfile();
      var p=peekPreset();
      label=p.label||cur;slot=p.slot||"?";build=p.client_build_number||0;
      h=statusLine();
    }catch(_e5){cur="vr";label="?";slot="?";build=0;h="Spoofer";}

    if(Forms&&Forms.FormRow){
      try{
        var kids=[];
        kids.push(React.createElement(Forms.FormRow,{label:"Spoofer 5.4.0",subLabel:h}));
        if(Forms.FormDivider)kids.push(React.createElement(Forms.FormDivider,null));
        kids.push(React.createElement(Forms.FormRow,{label:"Pick device (sheet)",subLabel:label+" → "+slot,onPress:function(){try{openPicker();}catch(e){log("picker",String(e));}}}));
        kids.push(React.createElement(Forms.FormRow,{label:"Multispoof",subLabel:multiRunning?(multiStatus||"on"):("off · max "+MAX_SATS)}));
        kids.push(React.createElement(Forms.FormRow,{
          label:multiRunning?"Stop multispoof":"Start multispoof",
          subLabel:(Array.isArray(storage.multiKeys)?storage.multiKeys.join(", "):"toggle chips below"),
          onPress:function(){
            try{
              if(multiRunning)stopAllMulti("user");
              else{
                var keys=(Array.isArray(storage.multiKeys)&&storage.multiKeys.length)?storage.multiKeys.slice():["vr","mobile"];
                startMulti(keys);
              }
            }catch(e){toast(String(e&&e.message||e));}
          }
        }));
        (function(){
          var picks=["desktop","mobile","ios","vr","web","xbox","playstation"];
          for(var pi=0;pi<picks.length;pi++){(function(pk){
            if(!PRESETS[pk])return;
            var on=Array.isArray(storage.multiKeys)&&storage.multiKeys.indexOf(pk)>=0;
            kids.push(React.createElement(Forms.FormRow,{
              label:(on?"✓ ":"○ ")+pk+" · "+(PRESETS[pk].slot||""),
              subLabel:on?"in multi set":"tap to toggle",
              onPress:function(){try{toggleMultiKey(pk);}catch(_e){}}
            }));
          })(picks[pi]);}
        })();
        if(Forms.FormDivider)kids.push(React.createElement(Forms.FormDivider,null));
        kids.push(React.createElement(Forms.FormRow,{label:"Refresh icons",subLabel:"client="+slot,onPress:function(){try{applyLocalPlatform();toast("client="+peekSlot());}catch(_e){}}}));
        kids.push(React.createElement(Forms.FormRow,{label:"Force reconnect",subLabel:"soft close + respoof",onPress:function(){try{forceReconnect("manual");}catch(_e){}}}));
        kids.push(React.createElement(Forms.FormRow,{label:"Status",subLabel:h}));
        if(Forms.FormDivider)kids.push(React.createElement(Forms.FormDivider,null));
        kids.push(React.createElement(Forms.FormRow,{label:"Devices",subLabel:"tap to spoof"}));
        for(var i=0;i<ORDER.length;i++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          kids.push(React.createElement(Forms.FormRow,{
            label:(cur===key?"✓ ":"")+pr.label,
            subLabel:pr.slot+" · "+(pr.browser||"")+" · build "+(pr.client_build_number||""),
            onPress:function(){try{setProfile(key);}catch(e){log("setProfile",String(e));toast(String(e&&e.message||e));}}
          }));
        })(ORDER[i]);}
        if(Forms.FormSection)return React.createElement(Forms.FormSection,{title:"Spoofer"},kids);
        return React.createElement(React.Fragment,null,kids);
      }catch(e){log("Forms Settings",String(e));}
    }

    if(RN&&(RN.ScrollView||RN.View)&&RN.Text){
      try{
        var Scroll=RN.ScrollView||RN.View;
        var Touch=RN.TouchableOpacity||RN.Pressable||RN.View;
        var rows=[];
        rows.push(React.createElement(RN.Text,{key:"h",style:{color:"#fff",fontSize:18,fontWeight:"700",margin:16}},"Spoofer 5.4"));
        rows.push(React.createElement(RN.Text,{key:"s",style:{color:"#888",marginHorizontal:16,marginBottom:12}},h));
        rows.push(React.createElement(Touch,{key:"ms",onPress:function(){
          try{if(multiRunning)stopAllMulti("user");else startMulti((storage.multiKeys&&storage.multiKeys.length)?storage.multiKeys:["vr","mobile"]);}catch(_e){}
        },style:{padding:14,backgroundColor:multiRunning?"#ED4245":"#5865F2",marginHorizontal:16,borderRadius:8,marginBottom:8}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"600"}},multiRunning?"Stop multispoof":"Start multispoof")));
        rows.push(React.createElement(Touch,{key:"r",onPress:function(){try{applyLocalPlatform();}catch(_e){}},style:{padding:14,backgroundColor:"#3BA55D",marginHorizontal:16,borderRadius:8,marginBottom:8}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"600"}},"Refresh icons")));
        rows.push(React.createElement(Touch,{key:"c",onPress:function(){try{forceReconnect("manual");}catch(_e){}},style:{padding:14,backgroundColor:"#ED4245",marginHorizontal:16,borderRadius:8,marginBottom:12}},
          React.createElement(RN.Text,{style:{color:"#fff",textAlign:"center",fontWeight:"600"}},"Force reconnect")));
        for(var j=0;j<ORDER.length;j++){(function(key){
          var pr=PRESETS[key];if(!pr)return;
          rows.push(React.createElement(Touch,{key:key,onPress:function(){try{setProfile(key);}catch(_e){}},style:{paddingVertical:14,paddingHorizontal:16,borderBottomWidth:1,borderBottomColor:"#333"}},
            React.createElement(RN.Text,{style:{color:cur===key?"#5865F2":"#fff",fontSize:16}},(cur===key?"✓ ":"")+pr.label+" → "+pr.slot),
            React.createElement(RN.Text,{style:{color:"#888",fontSize:12}},(pr.browser||"")+" · build "+(pr.client_build_number||""))));
        })(ORDER[j]);}
        return React.createElement(Scroll,{style:{flex:1}},rows);
      }catch(e){log("RN Settings",String(e));}
    }
  }catch(e){log("Settings fatal",String(e));}
  return null;
}

return{onLoad:onLoad,onUnload:onUnload,settings:Settings};
})()
