// 1. Supabase-Projekt anlegen und die Werte aus project settings hier eintragen.
const SUPABASE_ANON_KEY = "sb_publishable_Jn4onroL5c4H1qWHPGPpUA_0xgq2CLa";
const SUPABASE_URL = "https://loqiftvjexzzuzgczsxb.supabase.co";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("sb_publishable_Jn4onroL5c4H1qWHPGPpUA_0xgq2CLa");
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
let rules = [
 {id:"r1",number:"§ 01",category:"Allgemein",title:"Respektvoller Umgang",body:"Behandle alle Spieler respektvoll. Beleidigungen, Diskriminierung und absichtliche Provokationen sind untersagt."},
 {id:"r2",number:"§ 02",category:"Allgemein",title:"Roleplay-Pflicht",body:"Handle jederzeit so, dass eine glaubwürdige Roleplay-Situation entsteht. Vermeide Verhalten, das die Immersion anderer Spieler stört."},
 {id:"r3",number:"§ 03",category:"Roleplay",title:"Powergaming",body:"Unrealistische Handlungen oder das Erzwingen von Situationen ohne angemessene Reaktionsmöglichkeit sind untersagt."},
 {id:"r4",number:"§ 04",category:"Roleplay",title:"Metagaming",body:"Informationen, die dein Charakter nicht innerhalb des Roleplays erhalten hat, dürfen nicht IC verwendet werden."},
 {id:"r5",number:"§ 05",category:"Fraktionen",title:"Verantwortung",body:"Fraktionsmitglieder müssen die geltenden Serverregeln sowie ergänzende Fraktionsvorgaben beachten."}
];
const $=id=>document.getElementById(id);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const q=($("search").value||"").toLowerCase();
 const visible=rules.filter(r=>(r.title+" "+r.category+" "+r.body).toLowerCase().includes(q));
 $("toc").innerHTML=visible.map(r=>`<a class="toc-link" href="#${esc(r.id)}">${esc(r.number)} · ${esc(r.title)}</a>`).join("");
 $("rules").innerHTML=visible.map(r=>`<article class="rule" id="${esc(r.id)}"><div class="rule-top"><span class="number">${esc(r.number)}</span><span class="number">/ ${esc(r.category.toUpperCase())}</span></div><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p><div class="rule-actions"><a class="tiny" href="#regeln">ZUR ÜBERSICHT ↑</a><a class="tiny" href="#${esc(r.id)}">DIREKTLINK ↗</a></div></article>`).join("")||"<p>Keine passenden Regeln gefunden.</p>";
 if(!$("admin").classList.contains("hidden")) renderAdmin();
}
function renderAdmin(){ $("adminRules").innerHTML=rules.map(r=>`<div class="admin-item"><span>${esc(r.number)} · ${esc(r.title)}</span><span><button data-edit="${esc(r.id)}">Bearbeiten</button><button data-delete="${esc(r.id)}">Löschen</button></span></div>`).join("");}
$("search").addEventListener("input",render);
$("loginOpen").onclick=()=>$("loginModal").classList.remove("hidden");
$("loginClose").onclick=()=>$("loginModal").classList.add("hidden");
$("newRule").onclick=()=>$("ruleForm").reset();
$("loginForm").onsubmit=async e=>{e.preventDefault();$("loginMsg").textContent="";
 if(!db){$("loginMsg").textContent="Supabase ist noch nicht eingerichtet. Bitte zuerst README und SQL ausführen.";return;}
 const {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});
 if(error){$("loginMsg").textContent=error.message;return;}
 const {data:profile,error:pe}=await db.from("profiles").select("role").eq("id",data.user.id).single();
 if(pe||profile.role!=="owner"){await db.auth.signOut();$("loginMsg").textContent="Kein Owner-Zugriff für dieses Konto.";return;}
 $("loginModal").classList.add("hidden");$("admin").classList.remove("hidden");$("admin").scrollIntoView();await loadRules();
};
async function loadRules(){const {data,error}=await db.from("rules").select("*").order("sort_order");if(!error){rules=data.map(r=>({id:r.id,number:r.rule_number,category:r.category,title:r.title,body:r.body}));render();}}
$("ruleForm").onsubmit=async e=>{e.preventDefault();if(!db)return;const id=$("ruleId").value;const payload={title:$("ruleTitle").value,category:$("ruleCategory").value,body:$("ruleBody").value,rule_number:id?(rules.find(r=>r.id===id)?.number||"§ NEU"):`§ ${String(rules.length+1).padStart(2,"0")}`};
 let result=id?await db.from("rules").update(payload).eq("id",id):await db.from("rules").insert(payload);
 if(result.error){alert(result.error.message);return;}await loadRules();$("ruleForm").reset();};
$("adminRules").onclick=async e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){const r=rules.find(x=>x.id===edit);$("ruleId").value=r.id;$("ruleTitle").value=r.title;$("ruleCategory").value=r.category;$("ruleBody").value=r.body;}if(del&&confirm("Regel wirklich löschen?")){const {error}=await db.from("rules").delete().eq("id",del);if(error)alert(error.message);else await loadRules();}};
$("logout").onclick=async()=>{if(db)await db.auth.signOut();$("admin").classList.add("hidden");};
render();
