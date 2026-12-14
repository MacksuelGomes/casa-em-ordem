(function(){
"use strict";
var D=window.CASA_DATA, KEY="casa-em-ordem-v2", OLD="casa-em-ordem-v1";
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function parseIso(s){var p=String(s||"").split("-");return new Date(+p[0],(+p[1]||1)-1,+p[2]||1)}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x}
function mondayOf(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function fmtDate(s){if(!s)return"";return parseIso(s).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}
function money(v){return "R$ "+Number(v||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}
var DIAS=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
var hoje=new Date(), hojeIso=iso(hoje);

function padrao(){return{perfil:null,checks:{},puladas:{},extras:{},modos:{},destralhe:{},decisoes:[],sacola:{prazo:"",saiuEm:""},
 pesado:{},compras:[],inventario:[],manutencao:[],contas:[],visitas:[],fotos:[],revisoes:{},retomadaIgnorada:""}}
function load(){
 var s=padrao();
 try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object"){Object.keys(s).forEach(function(k){if(p[k]!==undefined)s[k]=p[k]});return s}}}catch(e){}
 // migração v1 -> v2 sem perda
 try{var old=JSON.parse(localStorage.getItem(OLD)||"null");
  if(old){Object.keys(old.checks||{}).forEach(function(dia){s.checks[dia]={};Object.keys(old.checks[dia]||{}).forEach(function(id){if(old.checks[dia][id])s.checks[dia][id]={by:"",min:minDaTarefa(id),zona:zonaDaTarefa(id)}})});
   Object.keys(old.destralhe||{}).forEach(function(id){if(old.destralhe[id])s.destralhe[id]=true});}
 }catch(e){}
 return s;
}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert("Espaço do aparelho cheio para salvar. Exporte os dados e apague fotos antigas.")}}

function zonaPorId(id){return D.zonas.find(function(z){return z.id===id})}
function todasTarefas(){var t=D.base.slice();D.zonas.forEach(function(z){t=t.concat(z.tarefas)});
 Object.keys(D.modos).forEach(function(k){t=t.concat(D.modos[k].tarefas)});return t}
function minDaTarefa(id){var t=todasTarefas().find(function(x){return x.id===id});return t?t.min:0}
function zonaDaTarefa(id){for(var i=0;i<D.zonas.length;i++){if(D.zonas[i].tarefas.some(function(t){return t.id===id}))return D.zonas[i].id}
 if(id.indexOf("base-")===0)return"base";return"modo"}

function perfil(){return state.perfil||{comodos:["cozinha","banheiro","quartos","sala","lavanderia"],moradores:["Eu"],criancas:false,pets:false,minutos:15,dias:[1,2,3,4,5,6],incomoda:"cozinha"}}
// Plano da semana: zonas escolhidas distribuídas nos dias escolhidos, rodando por semana
function planoSemana(ref){
 var p=perfil(), mon=mondayOf(ref||hoje);
 var zonas=p.comodos.map(zonaPorId).filter(Boolean);
 // ponto que mais incomoda primeiro
 zonas.sort(function(a,b){return (a.id===p.incomoda?-1:0)-(b.id===p.incomoda?-1:0)});
 var dias=p.dias.slice().sort(function(a,b){return ((a+6)%7)-((b+6)%7)});
 var semanaIdx=Math.floor(mondayOf(ref||hoje).getTime()/(7*864e5));
 var plano={}; // iso -> zonaId
 dias.forEach(function(dia,i){
   var data=addDays(mon,(dia+6)%7);
   if(zonas.length) plano[iso(data)]=zonas[(i+semanaIdx)%zonas.length].id;
 });
 return plano;
}
function tarefasDoDia(data){
 var p=perfil(), plano=planoSemana(data), zid=plano[iso(data)];
 var lista=D.base.slice();
 if(zid){var z=zonaPorId(zid);var n=p.minutos<=10?3:(p.minutos<=15?5:z.tarefas.length);
   lista=lista.concat(z.tarefas.slice(0,n));}
 (state.extras[iso(data)]||[]).forEach(function(id){
   var t=todasTarefas().find(function(x){return x.id===id});
   if(t&&!lista.some(function(x){return x.id===id}))lista.push(t);});
 return{zonaId:zid||null,tarefas:lista};
}
function progressoDia(data){
 var info=tarefasDoDia(data), done=state.checks[iso(data)]||{}, pul=state.puladas[iso(data)]||{};
 var validas=info.tarefas.filter(function(t){return !pul[t.id]});
 var feitas=validas.filter(function(t){return done[t.id]});
 return{total:validas.length,feitas:feitas.length,pct:validas.length?Math.round(feitas.length/validas.length*100):0,
   minutos:feitas.reduce(function(s,t){return s+(done[t.id].min||t.min)},0),zonaId:info.zonaId};
}
function sequencia(){
 var n=0,cursor=new Date(hoje);
 if(progressoDia(cursor).pct<100)cursor=addDays(cursor,-1);
 while(progressoDia(cursor).pct===100&&progressoDia(cursor).total>0){n++;cursor=addDays(cursor,-1);if(n>365)break}
 return n;
}
function responsavelPadrao(data){
 var p=perfil();if(p.moradores.length<2)return p.moradores[0]||"Eu";
 var idx=Math.floor(mondayOf(data).getTime()/(7*864e5))+((data.getDay()+6)%7);
 return p.moradores[Math.abs(idx)%p.moradores.length];
}

// ---------- Diagnóstico ----------
var diagTemp=null;
function renderDiagnostico(){
 var box=$("diagnosticoBox");
 if(state.perfil&&!diagTemp){box.innerHTML="";return}
 var p=diagTemp||perfil();
 function chips(nome,opcoes,sel,multi){
   return '<div class="chips" role="group" aria-label="'+esc(nome)+'">'+opcoes.map(function(o){
     var ativo=multi?sel.indexOf(o.v)>=0:sel===o.v;
     return '<button type="button" class="chip'+(ativo?" ativo":"")+'" data-diag="'+nome+'" data-valor="'+esc(o.v)+'" data-multi="'+(multi?1:0)+'">'+esc(o.t)+'</button>'}).join("")+"</div>";
 }
 box.innerHTML='<div class="card"><h3>Comece aqui: diagnóstico da sua casa</h3>'+
  '<p class="nota">Um minuto de respostas e o app monta a semana para a sua casa real — cômodos, moradores, tempo e dias possíveis.</p>'+
  '<label>Quais cômodos entram na rotina?</label>'+chips("comodos",D.zonas.map(function(z){return{v:z.id,t:z.nome}}),p.comodos,true)+
  '<label>Quem mora com você? (nomes separados por vírgula)</label>'+
  '<input id="diagMoradores" type="text" value="'+esc(p.moradores.join(", "))+'" placeholder="Ex.: Eu, Ana">'+
  '<div class="grid2"><div><label>Crianças em casa?</label>'+chips("criancas",[{v:"sim",t:"Sim"},{v:"nao",t:"Não"}],p.criancas?"sim":"nao",false)+'</div>'+
  '<div><label>Pets em casa?</label>'+chips("pets",[{v:"sim",t:"Sim"},{v:"nao",t:"Não"}],p.pets?"sim":"nao",false)+'</div></div>'+
  '<label>Tempo real por dia</label>'+chips("minutos",[{v:10,t:"10 min"},{v:15,t:"15 min"},{v:25,t:"25 min"}],p.minutos,false)+
  '<label>Dias em que você consegue fazer</label>'+chips("dias",[1,2,3,4,5,6,0].map(function(d){return{v:d,t:DIAS[d].slice(0,3)}}),p.dias,true)+
  '<label>O que mais incomoda hoje?</label>'+chips("incomoda",D.zonas.map(function(z){return{v:z.id,t:z.nome}}),p.incomoda,false)+
  '<button type="button" class="btn primario" id="btnSalvarDiag">Montar minha semana</button>'+
  '<p class="nota" id="diagErro"></p></div>';
 box.querySelectorAll("[data-diag]").forEach(function(b){b.addEventListener("click",function(){
   if(!diagTemp)diagTemp=JSON.parse(JSON.stringify(perfil()));
   var campo=b.getAttribute("data-diag"),valor=b.getAttribute("data-valor"),multi=b.getAttribute("data-multi")==="1";
   if(campo==="minutos")valor=+valor; if(campo==="dias")valor=+valor;
   if(campo==="criancas")diagTemp.criancas=valor==="sim";
   else if(campo==="pets")diagTemp.pets=valor==="sim";
   else if(multi){var arr=diagTemp[campo],i=arr.indexOf(valor);if(i>=0)arr.splice(i,1);else arr.push(valor)}
   else diagTemp[campo]=valor;
   var nomes=$("diagMoradores");if(nomes)diagTemp.moradores=nomes.value.split(",").map(function(s){return s.trim()}).filter(Boolean);
   renderDiagnostico();
 })});
 $("btnSalvarDiag").addEventListener("click",function(){
   var p2=diagTemp||JSON.parse(JSON.stringify(perfil()));
   p2.moradores=$("diagMoradores").value.split(",").map(function(s){return s.trim()}).filter(Boolean);
   if(!p2.moradores.length)p2.moradores=["Eu"];
   if(!p2.comodos.length){$("diagErro").textContent="Escolha pelo menos um cômodo.";return}
   if(!p2.dias.length){$("diagErro").textContent="Escolha pelo menos um dia.";return}
   if(p2.comodos.indexOf(p2.incomoda)<0)p2.incomoda=p2.comodos[0];
   state.perfil=p2;diagTemp=null;save();renderTudo();
 });
}

// ---------- Retomada ----------
function diasPerdidos(){
 var perdidos=[];
 for(var i=1;i<=7;i++){var d=addDays(hoje,-i),pr=progressoDia(d);
   if(pr.zonaId&&pr.total>0&&pr.pct<50)perdidos.push({data:d,zonaId:pr.zonaId,pct:pr.pct});}
 return perdidos;
}
function renderRetomada(){
 var box=$("retomadaBox"),perdidos=diasPerdidos();
 if(!state.perfil||!perdidos.length||state.retomadaIgnorada===hojeIso){box.innerHTML="";return}
 var zonas=perdidos.map(function(x){return zonaPorId(x.zonaId).nome}).join(", ");
 box.innerHTML='<div class="card"><h3>Retomada sem culpa</h3>'+
  '<p class="nota">Você perdeu '+perdidos.length+' dia(s) de zona ('+esc(zonas)+'). Não compense dobrando: '+
  'o essencial de hoje são pia, lixo e banheiro rápido. As zonas perdidas voltam na próxima semana.</p>'+
  '<div class="acoes"><button type="button" class="btn primario" id="btnRetomada">Adicionar essencial de hoje</button>'+
  '<button type="button" class="btn" id="btnIgnorarRetomada">Descartar atrasos</button></div></div>';
 $("btnRetomada").addEventListener("click",function(){
   state.extras[hojeIso]=state.extras[hojeIso]||[];
   ["coz-1","coz-4","ban-2"].forEach(function(id){if(state.extras[hojeIso].indexOf(id)<0)state.extras[hojeIso].push(id)});
   state.retomadaIgnorada=hojeIso;save();renderTudo();
 });
 $("btnIgnorarRetomada").addEventListener("click",function(){state.retomadaIgnorada=hojeIso;save();renderTudo()});
}

// ---------- Hoje ----------
var timer={restante:0,id:null};
function tarefaHtml(t,dataIso,mostrarPular){
 var done=(state.checks[dataIso]||{})[t.id], pul=(state.puladas[dataIso]||{})[t.id];
 var p=perfil();
 var sel="";
 if(p.moradores.length>1){
   var atual=done?done.by:responsavelPadrao(parseIso(dataIso));
   sel='<select data-resp="'+t.id+'" aria-label="Responsável por '+esc(t.label)+'">'+
     p.moradores.map(function(m){return '<option'+(m===atual?" selected":"")+'>'+esc(m)+'</option>'}).join("")+"</select>";
 }
 return '<div class="tarefa'+(done?" feita":"")+'">'+
  '<input type="checkbox" data-tarefa="'+t.id+'" '+(done?"checked":"")+' aria-label="'+esc(t.label)+'">'+
  '<div class="corpo"><div class="titulo">'+esc(t.label)+(pul?' <span class="pill warn">pulada</span>':"")+'</div>'+
  (t.como?'<p class="como">'+esc(t.como)+'</p>':"")+
  '<div class="meta"><span class="min-pill">'+t.min+' min</span>'+sel+
  (mostrarPular&&!done?'<button type="button" class="btn mini" data-pular="'+t.id+'">'+(pul?"Desfazer pulo":"Pular hoje")+'</button>':"")+
  "</div></div></div>";
}
function ligarTarefas(container,dataIso){
 container.querySelectorAll("[data-tarefa]").forEach(function(cb){cb.addEventListener("change",function(){
   var id=cb.getAttribute("data-tarefa");
   state.checks[dataIso]=state.checks[dataIso]||{};
   if(cb.checked){var sel=container.querySelector('[data-resp="'+id+'"]');
     state.checks[dataIso][id]={by:sel?sel.value:(perfil().moradores[0]||"Eu"),min:minDaTarefa(id),zona:zonaDaTarefa(id)};}
   else delete state.checks[dataIso][id];
   save();renderTudo();
 })});
 container.querySelectorAll("[data-pular]").forEach(function(b){b.addEventListener("click",function(){
   var id=b.getAttribute("data-pular");
   state.puladas[dataIso]=state.puladas[dataIso]||{};
   if(state.puladas[dataIso][id])delete state.puladas[dataIso][id];else state.puladas[dataIso][id]=true;
   save();renderTudo();
 })});
}
function renderHoje(){
 var p=perfil(),info=tarefasDoDia(hoje),pr=progressoDia(hoje);
 var z=info.zonaId?zonaPorId(info.zonaId):null;
 $("hojeTitulo").textContent="Hoje"+(z?": "+z.nome:" — dia livre da rotina");
 $("hojeIntro").textContent=hoje.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})+
   (z?". "+z.foco:" Sem zona hoje pelo seu plano. Base mínima e descanso também contam.")+
   (p.criancas?" Com crianças, o critério é casa funcional, não perfeita.":"")+
   (p.pets?" Com pets, inclua potes e área deles no reset.":"");
 var semanaMin=0,semanaFeitos=0;
 for(var i=0;i<7;i++){var d=addDays(mondayOf(hoje),i),pd=progressoDia(d);semanaMin+=pd.minutos;if(pd.pct===100&&pd.total)semanaFeitos++}
 $("hojeCartoes").innerHTML=
  cartao(sequencia(),"dias de sequência")+cartao(pr.pct+"%","de hoje ("+pr.feitas+"/"+pr.total+")")+
  cartao(pr.minutos+" min","feitos hoje")+cartao(semanaMin+" min","na semana · "+semanaFeitos+" dia(s) fechado(s)");
 var totalMin=info.tarefas.reduce(function(s,t){return s+t.min},0);
 if(!timer.id&&timer.restante===0)timer.restante=p.minutos*60;
 $("hojeCard").innerHTML="<h3>Roteiro de hoje — na ordem</h3>"+
  (z?'<p class="nota"><strong>Pronto quando:</strong> '+esc(z.pronto)+"</p>":"")+
  '<div class="timer"><span>Timer da sessão</span><strong id="timerValor">'+fmtTimer(timer.restante)+'</strong>'+
  '<div class="acoes"><button type="button" class="btn primario" id="timerBtn">'+(timer.id?"Pausar":"Iniciar "+p.minutos+" min")+'</button>'+
  '<button type="button" class="btn" id="timerReset">Zerar</button></div></div>'+
  info.tarefas.map(function(t){return tarefaHtml(t,hojeIso,true)}).join("")+
  '<p class="nota">Roteiro soma ~'+totalMin+' min com a base diária. Pulou uma tarefa? Ela sai da conta de hoje e a zona volta na semana que vem.</p>'+
  (pr.pct===100&&pr.total?'<p class="alerta ok">Dia fechado. Casa em ordem, sem faxina infinita. ✓</p>':"");
 ligarTarefas($("hojeCard"),hojeIso);
 $("timerBtn").addEventListener("click",function(){
   if(timer.id){clearInterval(timer.id);timer.id=null;renderHoje();return}
   if(timer.restante<=0)timer.restante=p.minutos*60;
   timer.id=setInterval(function(){timer.restante--;
     var el=$("timerValor");if(el)el.textContent=fmtTimer(Math.max(0,timer.restante));
     if(timer.restante<=0){clearInterval(timer.id);timer.id=null;
       try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}
       renderHoje();}},1000);
   renderHoje();
 });
 $("timerReset").addEventListener("click",function(){if(timer.id)clearInterval(timer.id);timer.id=null;timer.restante=p.minutos*60;renderHoje()});
 renderModos();
}
function fmtTimer(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function cartao(v,l){return '<div class="cartao"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>'}

// ---------- Modos ----------
var modoAtual="";
function renderModos(){
 $("modosBotoes").innerHTML=Object.keys(D.modos).map(function(k){
   return '<button type="button" class="cat-btn'+(modoAtual===k?" ativo":"")+'" data-modo="'+k+'">'+esc(D.modos[k].titulo)+'</button>'}).join("");
 $("modosBotoes").querySelectorAll("[data-modo]").forEach(function(b){b.addEventListener("click",function(){
   modoAtual=modoAtual===b.getAttribute("data-modo")?"":b.getAttribute("data-modo");renderModos();})});
 var box=$("modoBox");
 if(!modoAtual){box.innerHTML="";return}
 var m=D.modos[modoAtual];
 box.innerHTML='<h3 class="sub">'+esc(m.titulo)+'</h3><p class="nota">'+esc(m.desc)+'</p>'+
   m.tarefas.map(function(t){return tarefaHtml(t,hojeIso,false)}).join("");
 ligarTarefas(box,hojeIso);
}

// ---------- Semana ----------
function renderSemana(){
 var p=perfil(),plano=planoSemana(hoje),mon=mondayOf(hoje),html="";
 for(var i=0;i<7;i++){var d=addDays(mon,i),dIso=iso(d),zid=plano[dIso],pr=progressoDia(d);
   html+='<div class="semana-linha'+(dIso===hojeIso?" hoje":"")+'"><span class="dia">'+DIAS[d.getDay()]+'</span>'+
    '<span class="zona">'+(zid?esc(zonaPorId(zid).nome):"Livre / base mínima")+
    (p.moradores.length>1&&zid?' <span class="pill">'+esc(responsavelPadrao(d))+'</span>':"")+
    (dIso===hojeIso?' <span class="pill ok">hoje</span>':"")+'</span>'+
    '<strong>'+(pr.total?pr.pct+"%":"—")+"</strong></div>";}
 var semZona=p.comodos.filter(function(c){return Object.keys(plano).every(function(k){return plano[k]!==c})});
 $("semanaLista").innerHTML=html+(semZona.length?'<p class="nota">Fora desta semana (entra na próxima pelo rodízio): '+
   semZona.map(function(c){return esc(zonaPorId(c).nome)}).join(", ")+".</p>":"");
 // pesado: um por semana em rodízio
 var semanaIdx=Math.abs(Math.floor(mon.getTime()/(7*864e5)));
 var daSemana=D.pesado[semanaIdx%D.pesado.length];
 $("pesadoBox").innerHTML='<p class="nota"><strong>Pesado desta semana:</strong> '+esc(daSemana.label)+' (~'+daSemana.min+' min). '+esc(daSemana.dica)+"</p>"+
  D.pesado.map(function(item){
    var feito=state.pesado[item.id];
    var vencido=!feito||(hoje-parseIso(feito))/864e5>56;
    return '<div class="tarefa'+(feito&&!vencido?" feita":"")+'"><input type="checkbox" data-pesado="'+item.id+'" '+(feito&&!vencido?"checked":"")+' aria-label="'+esc(item.label)+'">'+
     '<div class="corpo"><div class="titulo">'+esc(item.label)+(item.id===daSemana.id?' <span class="pill ok">desta semana</span>':"")+
     (vencido&&feito?' <span class="pill warn">faz tempo</span>':"")+'</div>'+
     '<p class="como">'+esc(item.dica)+(feito?" Última vez: "+fmtDate(feito)+".":" Nunca marcado.")+'</p>'+
     '<div class="meta"><span class="min-pill">'+item.min+' min</span></div></div></div>'}).join("");
 $("pesadoBox").querySelectorAll("[data-pesado]").forEach(function(cb){cb.addEventListener("change",function(){
   var id=cb.getAttribute("data-pesado");
   if(cb.checked)state.pesado[id]=hojeIso;else delete state.pesado[id];
   save();renderTudo();})});
 // revisão de domingo
 var chave=iso(mon),rev=state.revisoes[chave]||{funcionou:"",atrasou:"",ajuste:""};
 $("revisaoBox").innerHTML=
  '<label for="revFuncionou">O que funcionou nesta semana?</label><input id="revFuncionou" type="text" value="'+esc(rev.funcionou)+'" placeholder="Ex.: timer de 15 min depois do jantar">'+
  '<label for="revAtrasou" style="margin-top:10px">Qual zona atrasou?</label><input id="revAtrasou" type="text" value="'+esc(rev.atrasou)+'" placeholder="Ex.: banheiro, duas semanas seguidas">'+
  '<label for="revAjuste" style="margin-top:10px">Ajuste para a semana que vem</label><input id="revAjuste" type="text" value="'+esc(rev.ajuste)+'" placeholder="Ex.: baixar para 10 min nos dias de aula">'+
  '<button type="button" class="btn primario" id="btnSalvarRev">Salvar revisão da semana</button>'+
  (state.revisoes[chave]?'<p class="nota">Revisão desta semana salva.</p>':"");
 $("btnSalvarRev").addEventListener("click",function(){
   state.revisoes[chave]={funcionou:$("revFuncionou").value.trim(),atrasou:$("revAtrasou").value.trim(),ajuste:$("revAjuste").value.trim()};
   save();renderTudo();});
 $("perfilResumo").innerHTML='<dl class="linhas">'+
  "<div><dt>Cômodos</dt><dd>"+p.comodos.map(function(c){return esc(zonaPorId(c).nome)}).join(", ")+"</dd></div>"+
  "<div><dt>Moradores</dt><dd>"+esc(p.moradores.join(", "))+"</dd></div>"+
  "<div><dt>Tempo por dia</dt><dd>"+p.minutos+" min</dd></div>"+
  "<div><dt>Dias</dt><dd>"+p.dias.slice().sort(function(a,b){return((a+6)%7)-((b+6)%7)}).map(function(d){return DIAS[d]}).join(", ")+"</dd></div>"+
  "<div><dt>Mais incomoda</dt><dd>"+esc(zonaPorId(p.incomoda).nome)+"</dd></div></dl>";
}

// ---------- Destralhe ----------
function renderDestralhe(){
 var feitos=D.destralhe.filter(function(d){return state.destralhe[d.id]}).length;
 var saiu=state.decisoes.filter(function(d){return d.saiu}).reduce(function(s,d){return s+(+d.qtd||1)},0);
 var aguardando=state.decisoes.filter(function(d){return d.decisao!=="Fica"&&!d.saiu}).reduce(function(s,d){return s+(+d.qtd||1)},0);
 var vendido=state.decisoes.filter(function(d){return d.decisao==="Vende"&&d.saiu}).reduce(function(s,d){return s+(+d.valor||0)},0);
 $("destralheCartoes").innerHTML=cartao(feitos+"/7","dias de destralhe")+cartao(saiu,"itens já saíram")+
  cartao(aguardando,"aguardando sair")+cartao(money(vendido),"vendido no destralhe");
 $("destralheLista").innerHTML=D.destralhe.map(function(d){
   var feito=!!state.destralhe[d.id];
   return '<div class="tarefa'+(feito?" feita":"")+'"><input type="checkbox" data-des="'+d.id+'" '+(feito?"checked":"")+' aria-label="'+esc(d.title)+'">'+
    '<div class="corpo"><div class="titulo">'+esc(d.dia+" · "+d.title)+'</div><p class="como">'+esc(d.label)+"</p></div></div>"}).join("");
 $("destralheLista").querySelectorAll("[data-des]").forEach(function(cb){cb.addEventListener("change",function(){
   var id=cb.getAttribute("data-des");
   if(cb.checked)state.destralhe[id]=true;else delete state.destralhe[id];
   save();renderTudo();})});
 $("decTipo").innerHTML=D.decisoes.map(function(d){return "<option>"+d+"</option>"}).join("");
 $("decisoesLista").innerHTML=state.decisoes.length?state.decisoes.slice().reverse().map(function(d){
   return '<div class="hist-item"><strong>'+esc(d.item)+'</strong> <span class="pill '+(d.saiu?"ok":(d.decisao==="Fica"?"":"warn"))+'">'+
    esc(d.decisao)+(d.saiu?" · saiu":"")+'</span><div class="meta">'+(+d.qtd||1)+" item(ns) · "+fmtDate(d.data)+
    (d.valor?" · "+money(d.valor):"")+'</div>'+
    (d.decisao!=="Fica"&&!d.saiu?'<button type="button" class="btn mini" data-saiu="'+d.id+'">Marcar que saiu de casa</button>':"")+
    '<button type="button" class="btn mini" data-del-dec="'+d.id+'">Excluir</button></div>'}).join("")
   :'<p class="vazio">Nenhuma decisão registrada ainda. Comece por uma gaveta.</p>';
 ligarBotoes($("decisoesLista"),"data-saiu",function(id){var d=state.decisoes.find(function(x){return x.id===id});if(d)d.saiu=true});
 ligarBotoes($("decisoesLista"),"data-del-dec",function(id){state.decisoes=state.decisoes.filter(function(x){return x.id!==id})});
 var sac=state.sacola;
 var prazoTxt=sac.saiuEm?"Sacola saiu em "+fmtDate(sac.saiuEm)+". Parabéns — destralhe só termina quando sai.":
   sac.prazo?("Prazo da sacola: "+fmtDate(sac.prazo)+((parseIso(sac.prazo)-hoje)/864e5<0?" — venceu! Leve hoje ou remarque sem culpa.":"")):
   "Sem prazo definido. Sacola sem prazo vira mobília.";
 $("sacolaBox").innerHTML='<p class="nota">'+esc(prazoTxt)+'</p>'+
  '<div class="grid2"><div><label for="sacolaPrazo">Prazo para a sacola sair</label><input id="sacolaPrazo" type="date" value="'+esc(sac.prazo||"")+'"></div></div>'+
  '<div class="acoes"><button type="button" class="btn" id="btnPrazoSacola">Salvar prazo</button>'+
  '<button type="button" class="btn primario" id="btnSacolaSaiu">A sacola saiu de casa</button></div>';
 $("btnPrazoSacola").addEventListener("click",function(){state.sacola.prazo=$("sacolaPrazo").value;state.sacola.saiuEm="";save();renderTudo()});
 $("btnSacolaSaiu").addEventListener("click",function(){
   state.sacola.saiuEm=hojeIso;
   state.decisoes.forEach(function(d){if(d.decisao!=="Fica")d.saiu=true});
   save();renderTudo();});
}
function ligarBotoes(container,attr,fn){
 container.querySelectorAll("["+attr+"]").forEach(function(b){b.addEventListener("click",function(){
   fn(b.getAttribute(attr));save();renderTudo();})});
}

// ---------- Casa ----------
function proximaManutencao(m){return addDays(parseIso(m.ultima||hojeIso),+m.cadaDias||30)}
function renderCasa(){
 var vencidas=state.manutencao.filter(function(m){return proximaManutencao(m)<=hoje}).length;
 var mesAtual=hojeIso.slice(0,7);
 var contasAbertas=state.contas.filter(function(c){return c.pagoMes!==mesAtual}).length;
 var proxVisita=state.visitas.filter(function(v){return v.data>=hojeIso}).sort(function(a,b){return a.data<b.data?-1:1})[0];
 $("casaCartoes").innerHTML=cartao(state.inventario.length,"itens no inventário")+
  cartao(vencidas,"manutenções vencidas")+cartao(contasAbertas,"contas abertas no mês")+
  cartao(proxVisita?fmtDate(proxVisita.data):"—",proxVisita?("próxima: "+proxVisita.titulo):"sem visita marcada");
 var busca=($("invBusca").value||"").toLowerCase();
 var inv=state.inventario.filter(function(i){return !busca||(i.item+" "+i.local+" "+(i.nota||"")).toLowerCase().indexOf(busca)>=0});
 $("inventarioLista").innerHTML=inv.length?inv.map(function(i){
   return '<div class="hist-item"><strong>'+esc(i.item)+'</strong><div class="meta">📍 '+esc(i.local)+
    (i.nota?" · "+esc(i.nota):"")+'</div><button type="button" class="btn mini" data-del-inv="'+i.id+'">Excluir</button></div>'}).join("")
   :'<p class="vazio">'+(busca?"Nada encontrado para essa busca.":"Inventário vazio. Guarde onde ficam documentos, pilhas, cabos e remédios.")+"</p>";
 ligarBotoes($("inventarioLista"),"data-del-inv",function(id){state.inventario=state.inventario.filter(function(x){return x.id!==id})});
 var mans=state.manutencao.slice().sort(function(a,b){return proximaManutencao(a)-proximaManutao(b)});
 function proximaManutao(m){return proximaManutencao(m)}
 $("manutencaoLista").innerHTML=mans.length?mans.map(function(m){
   var prox=proximaManutencao(m),dias=Math.round((prox-hoje)/864e5);
   var pill=dias<0?'<span class="pill bad">vencida há '+(-dias)+'d</span>':dias===0?'<span class="pill warn">vence hoje</span>':
     dias<=7?'<span class="pill warn">em '+dias+'d</span>':'<span class="pill ok">em '+dias+'d</span>';
   return '<div class="hist-item"><strong>'+esc(m.item)+'</strong> '+pill+
    '<div class="meta">A cada '+m.cadaDias+' dias · última: '+fmtDate(m.ultima)+' · próxima: '+fmtDate(iso(prox))+'</div>'+
    '<button type="button" class="btn mini" data-fez-man="'+m.id+'">Fiz hoje</button>'+
    '<button type="button" class="btn mini" data-del-man="'+m.id+'">Excluir</button></div>'}).join("")
   :'<p class="vazio">Nenhuma manutenção cadastrada. Filtro, esponja e ralo são bons começos.</p>';
 ligarBotoes($("manutencaoLista"),"data-fez-man",function(id){var m=state.manutencao.find(function(x){return x.id===id});if(m)m.ultima=hojeIso});
 ligarBotoes($("manutencaoLista"),"data-del-man",function(id){state.manutencao=state.manutencao.filter(function(x){return x.id!==id})});
 var contas=state.contas.slice().sort(function(a,b){return a.dia-b.dia});
 var totalMes=contas.reduce(function(s,c){return s+(+c.valor||0)},0);
 $("contasLista").innerHTML=(contas.length?contas.map(function(c){
   var pago=c.pagoMes===mesAtual;
   var vence=new Date(hoje.getFullYear(),hoje.getMonth(),Math.min(c.dia,28));
   var atrasada=!pago&&vence<hoje;
   return '<div class="hist-item"><strong>'+esc(c.nome)+'</strong> '+
    (pago?'<span class="pill ok">paga neste mês</span>':atrasada?'<span class="pill bad">venceu dia '+c.dia+'</span>':'<span class="pill warn">vence dia '+c.dia+'</span>')+
    '<div class="meta">'+(c.valor?money(c.valor)+" típico":"valor não informado")+'</div>'+
    '<button type="button" class="btn mini" data-pagar="'+c.id+'">'+(pago?"Desmarcar pagamento":"Marcar paga")+'</button>'+
    '<button type="button" class="btn mini" data-del-conta="'+c.id+'">Excluir</button></div>'}).join("")+
   (totalMes?'<p class="nota">Total típico das contas cadastradas: <strong>'+money(totalMes)+'</strong>/mês.</p>':"")
   :'<p class="vazio">Nenhuma conta cadastrada. Energia, água e internet são as clássicas esquecidas.</p>');
 ligarBotoes($("contasLista"),"data-pagar",function(id){var c=state.contas.find(function(x){return x.id===id});
   if(c)c.pagoMes=c.pagoMes===mesAtual?"":mesAtual});
 ligarBotoes($("contasLista"),"data-del-conta",function(id){state.contas=state.contas.filter(function(x){return x.id!==id})});
 var visitas=state.visitas.slice().sort(function(a,b){return a.data<b.data?-1:1});
 $("visitasLista").innerHTML=visitas.length?visitas.map(function(v){
   var dias=Math.round((parseIso(v.data)-hoje)/864e5);
   var pill=dias<0?'<span class="pill">já foi</span>':dias===0?'<span class="pill warn">é hoje</span>':
     dias===1?'<span class="pill warn">amanhã</span>':'<span class="pill ok">em '+dias+' dias</span>';
   return '<div class="hist-item"><strong>'+esc(v.titulo)+'</strong> '+pill+
    '<div class="meta">'+fmtDate(v.data)+(v.nota?" · "+esc(v.nota):"")+'</div>'+
    (dias>=0&&dias<=2?'<button type="button" class="btn mini" data-modo-visita="1">Abrir modo Visita em 30 min</button>':"")+
    '<button type="button" class="btn mini" data-del-vis="'+v.id+'">Excluir</button></div>'}).join("")
   :'<p class="vazio">Nenhuma visita ou evento marcado.</p>';
 ligarBotoes($("visitasLista"),"data-del-vis",function(id){state.visitas=state.visitas.filter(function(x){return x.id!==id})});
 $("visitasLista").querySelectorAll("[data-modo-visita]").forEach(function(b){b.addEventListener("click",function(){
   modoAtual="visita";trocarAba("hoje");renderModos();})});
 $("fotosLista").innerHTML=state.fotos.length?'<div class="fotos">'+state.fotos.slice().reverse().map(function(f){
   return '<div class="foto-card"><img src="'+f.dataUrl+'" alt="'+esc(f.local+" — "+f.quando)+'">'+
    '<div class="legenda"><strong>'+esc(f.local)+'</strong> · '+esc(f.quando)+'<br>'+fmtDate(f.data)+
    '<br><button type="button" class="btn mini" data-del-foto="'+f.id+'">Excluir</button></div></div>'}).join("")+"</div>"
   :'<p class="vazio">Nenhuma foto ainda. O antes de hoje é a prova do depois.</p>';
 ligarBotoes($("fotosLista"),"data-del-foto",function(id){state.fotos=state.fotos.filter(function(x){return x.id!==id})});
}

// ---------- Compras ----------
function renderCompras(){
 var abertas=state.compras.filter(function(c){return !c.comprado});
 var recorrentes=state.compras.filter(function(c){return c.recorrente});
 $("comprasCartoes").innerHTML=cartao(abertas.length,"itens para comprar")+
  cartao(state.compras.filter(function(c){return c.comprado}).length,"já comprados")+
  cartao(recorrentes.length,"recorrentes")+cartao(D.comprasBase.length,"atalhos rápidos");
 $("comprasRapidas").innerHTML=D.comprasBase.map(function(nome){
   var ja=abertas.some(function(c){return c.nome.toLowerCase()===nome.toLowerCase()});
   return '<button type="button" class="cat-btn'+(ja?" ativo":"")+'" data-rapida="'+esc(nome)+'">'+esc(nome)+(ja?" ✓":"")+"</button>"}).join("");
 $("comprasRapidas").querySelectorAll("[data-rapida]").forEach(function(b){b.addEventListener("click",function(){
   var nome=b.getAttribute("data-rapida");
   if(!state.compras.some(function(c){return !c.comprado&&c.nome.toLowerCase()===nome.toLowerCase()}))
     state.compras.push({id:uid(),nome:nome,qtd:"1",cat:"Limpeza",recorrente:"",comprado:false});
   save();renderTudo();})});
 var cats={};
 state.compras.forEach(function(c){(cats[c.cat]=cats[c.cat]||[]).push(c)});
 $("comprasLista").innerHTML=state.compras.length?Object.keys(cats).map(function(cat){
   return "<h4>"+esc(cat)+"</h4>"+cats[cat].map(function(c){
     return '<div class="tarefa'+(c.comprado?" feita":"")+'"><input type="checkbox" data-compra="'+c.id+'" '+(c.comprado?"checked":"")+' aria-label="'+esc(c.nome)+'">'+
      '<div class="corpo"><div class="titulo">'+esc(c.nome)+(c.recorrente?' <span class="pill">'+esc(c.recorrente)+"</span>":"")+'</div>'+
      '<p class="como">'+esc(c.qtd||"1")+'</p>'+
      '<button type="button" class="btn mini" data-del-compra="'+c.id+'">Excluir</button></div></div>'}).join("")}).join("")
   :'<p class="vazio">Lista vazia. Marque o que falta nos atalhos ou adicione acima.</p>';
 $("comprasLista").querySelectorAll("[data-compra]").forEach(function(cb){cb.addEventListener("change",function(){
   var c=state.compras.find(function(x){return x.id===cb.getAttribute("data-compra")});
   if(c)c.comprado=cb.checked;save();renderTudo();})});
 ligarBotoes($("comprasLista"),"data-del-compra",function(id){state.compras=state.compras.filter(function(x){return x.id!==id})});
}

// ---------- Registro e gráficos ----------
function barras(titulo,linhas){
 var max=Math.max.apply(null,linhas.map(function(l){return l.v}).concat([1]));
 return '<div class="grafico"><h4>'+esc(titulo)+"</h4>"+linhas.map(function(l){
   return '<div class="barra-linha"><span>'+esc(l.t)+'</span><div class="barra-trilho"><div class="barra-valor'+
    (l.classe?" "+l.classe:"")+'" style="width:'+Math.round(l.v/max*100)+'%"></div></div><strong>'+esc(l.rotulo)+"</strong></div>"}).join("")+"</div>";
}
function renderRegistro(){
 var min28=0,diasFechados=0,tarefasFeitas=0;
 for(var i=0;i<28;i++){var pr=progressoDia(addDays(hoje,-i));min28+=pr.minutos;tarefasFeitas+=pr.feitas;
   if(pr.pct===100&&pr.total)diasFechados++}
 $("registroCartoes").innerHTML=cartao(sequencia(),"dias de sequência atual")+
  cartao(diasFechados+"/28","dias fechados (4 semanas)")+cartao(min28+" min","de manutenção em 28 dias")+
  cartao(tarefasFeitas,"tarefas feitas em 28 dias");
 // minutos por dia (14 dias)
 var linhasMin=[];
 for(var j=13;j>=0;j--){var d=addDays(hoje,-j),p2=progressoDia(d);
   linhasMin.push({t:DIAS[d.getDay()].slice(0,3)+" "+d.getDate(),v:p2.minutos,rotulo:p2.minutos+"m",
     classe:p2.minutos===0?"vermelho":""});}
 // % por zona (28 dias): tarefas feitas / tarefas da zona nos dias de zona
 var porZona={};
 D.zonas.forEach(function(z){porZona[z.id]={feitas:0,total:0}});
 for(var k=0;k<28;k++){var d2=addDays(hoje,-k),info=tarefasDoDia(d2),done=state.checks[iso(d2)]||{};
   info.tarefas.forEach(function(t){var zid=zonaDaTarefa(t.id);
     if(porZona[zid]){porZona[zid].total++;if(done[t.id])porZona[zid].feitas++}});}
 var linhasZona=D.zonas.filter(function(z){return porZona[z.id].total>0}).map(function(z){
   var pct=Math.round(porZona[z.id].feitas/porZona[z.id].total*100);
   return{t:z.nome,v:pct,rotulo:pct+"%",classe:pct<50?"vermelho":pct>=80?"verde":""}})
   .sort(function(a,b){return a.v-b.v});
 // tarefas por morador (28 dias)
 var porMorador={};
 Object.keys(state.checks).forEach(function(dia){
   if((hoje-parseIso(dia))/864e5>28)return;
   Object.keys(state.checks[dia]).forEach(function(id){var by=state.checks[dia][id].by||"Eu";
     porMorador[by]=(porMorador[by]||0)+1;});});
 var linhasMorador=Object.keys(porMorador).map(function(m){return{t:m,v:porMorador[m],rotulo:String(porMorador[m])}});
 // minutos por semana (8 semanas)
 var linhasSemana=[];
 for(var s=7;s>=0;s--){var mon=addDays(mondayOf(hoje),-7*s),tot=0;
   for(var w=0;w<7;w++)tot+=progressoDia(addDays(mon,w)).minutos;
   linhasSemana.push({t:"Sem. "+fmtDate(iso(mon)),v:tot,rotulo:tot+"m"});}
 $("graficos").innerHTML=
  barras("Minutos de manutenção por dia (14 dias)",linhasMin)+
  (linhasZona.length?barras("Cumprimento por zona (28 dias) — a mais atrasada primeiro",linhasZona):"")+
  (linhasMorador.length>1?barras("Tarefas feitas por morador (28 dias)",linhasMorador):"")+
  barras("Minutos por semana (8 semanas)",linhasSemana);
 var hist=[];
 for(var h=0;h<14;h++){var dh=addDays(hoje,-h),ph=progressoDia(dh);
   if(ph.total)hist.push({data:dh,pr:ph});}
 $("historicoLista").innerHTML=hist.length?hist.map(function(x){
   return '<div class="hist-item"><strong>'+DIAS[x.data.getDay()]+" "+fmtDate(iso(x.data))+"</strong> "+
    '<span class="pill '+(x.pr.pct===100?"ok":x.pr.pct>=50?"warn":"bad")+'">'+x.pr.pct+"%</span>"+
    '<div class="meta">'+(x.pr.zonaId?esc(zonaPorId(x.pr.zonaId).nome):"Base mínima")+" · "+
    x.pr.feitas+"/"+x.pr.total+" tarefas · "+x.pr.minutos+" min</div></div>"}).join("")
   :'<p class="vazio">Sem histórico ainda. Marque as tarefas de hoje para começar.</p>';
}

// ---------- Guia ----------
function renderGuia(){
 $("guiaLista").innerHTML=D.guia.map(function(g){
   return '<div class="card"><h3>'+esc(g.t)+"</h3><p>"+esc(g.p)+"</p></div>"}).join("");
 $("prontoLista").innerHTML='<dl class="linhas">'+D.zonas.map(function(z){
   return "<div><dt>"+esc(z.nome)+"</dt><dd style='white-space:normal;text-align:left'>"+esc(z.pronto)+"</dd></div>"}).join("")+"</dl>";
 $("exemploTexto").textContent=D.example;
}

// ---------- Formulários e ações ----------
function ligarFormularios(){
 $("formDecisao").addEventListener("submit",function(e){e.preventDefault();
   var item=$("decItem").value.trim();if(!item)return;
   state.decisoes.push({id:uid(),item:item,decisao:$("decTipo").value,qtd:+$("decQtd").value||1,
     valor:+$("decValor").value||0,data:hojeIso,saiu:false});
   $("decItem").value="";$("decValor").value="";save();renderTudo();});
 $("formInventario").addEventListener("submit",function(e){e.preventDefault();
   var item=$("invItem").value.trim(),local=$("invLocal").value.trim();if(!item||!local)return;
   state.inventario.push({id:uid(),item:item,local:local,nota:$("invNota").value.trim()});
   $("invItem").value="";$("invLocal").value="";$("invNota").value="";save();renderTudo();});
 $("invBusca").addEventListener("input",renderCasa);
 $("formManutencao").addEventListener("submit",function(e){e.preventDefault();
   var item=$("manItem").value.trim();if(!item)return;
   state.manutencao.push({id:uid(),item:item,cadaDias:+$("manCada").value||30,ultima:$("manUltima").value||hojeIso});
   $("manItem").value="";save();renderTudo();});
 $("formConta").addEventListener("submit",function(e){e.preventDefault();
   var nome=$("contaNome").value.trim(),dia=+$("contaDia").value;if(!nome||!dia)return;
   state.contas.push({id:uid(),nome:nome,dia:Math.min(31,Math.max(1,dia)),valor:+$("contaValor").value||0,pagoMes:""});
   $("contaNome").value="";$("contaDia").value="";$("contaValor").value="";save();renderTudo();});
 $("formVisita").addEventListener("submit",function(e){e.preventDefault();
   var titulo=$("visTitulo").value.trim(),data=$("visData").value;if(!titulo||!data)return;
   state.visitas.push({id:uid(),titulo:titulo,data:data,nota:$("visNota").value.trim()});
   $("visTitulo").value="";$("visNota").value="";save();renderTudo();});
 $("formFoto").addEventListener("submit",function(e){e.preventDefault();
   var local=$("fotoLocal").value.trim()||"Casa",quando=$("fotoQuando").value,arq=$("fotoArquivo").files[0];
   if(!arq){alert("Escolha uma foto primeiro.");return}
   var img=new Image(),url=URL.createObjectURL(arq);
   img.onload=function(){
     var max=720,escala=Math.min(1,max/Math.max(img.width,img.height));
     var cv=document.createElement("canvas");
     cv.width=Math.round(img.width*escala);cv.height=Math.round(img.height*escala);
     cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
     URL.revokeObjectURL(url);
     state.fotos.push({id:uid(),local:local,quando:quando,data:hojeIso,dataUrl:cv.toDataURL("image/jpeg",0.72)});
     $("fotoLocal").value="";$("fotoArquivo").value="";save();renderTudo();
   };
   img.onerror=function(){alert("Não consegui ler essa foto. Tente outra imagem.")};
   img.src=url;});
 $("formCompra").addEventListener("submit",function(e){e.preventDefault();
   var nome=$("compraNome").value.trim();if(!nome)return;
   state.compras.push({id:uid(),nome:nome,qtd:$("compraQtd").value.trim()||"1",cat:$("compraCat").value,
     recorrente:$("compraRec").value,comprado:false});
   $("compraNome").value="";$("compraQtd").value="";save();renderTudo();});
 $("btnCopiarLista").addEventListener("click",function(){
   var abertas=state.compras.filter(function(c){return !c.comprado});
   var texto="Lista de compras da casa:\n"+(abertas.length?abertas.map(function(c){
     return "- "+c.nome+" ("+(c.qtd||"1")+")"}).join("\n"):"(vazia)");
   function feito(){alert("Lista copiada. Cole no WhatsApp ou onde quiser.")}
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(texto).then(feito,function(){prompt("Copie a lista:",texto)});
   else prompt("Copie a lista:",texto);});
 $("btnRecorrentes").addEventListener("click",function(){
   var n=0;
   state.compras.filter(function(c){return c.recorrente&&c.comprado}).forEach(function(c){c.comprado=false;n++});
   save();renderTudo();
   alert(n?n+" item(ns) recorrente(s) de volta à lista.":"Nenhum recorrente comprado para repor. Marque itens como recorrentes ao adicionar.");});
 $("btnRefazerDiag").addEventListener("click",function(){
   diagTemp=JSON.parse(JSON.stringify(perfil()));trocarAba("hoje");renderDiagnostico();
   window.scrollTo(0,0);});
 $("btnExportar").addEventListener("click",function(){
   var blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
   var a=document.createElement("a");a.href=URL.createObjectURL(blob);
   a.download="casa-em-ordem-backup-"+hojeIso+".json";a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href)},2000);});
 $("btnReset").addEventListener("click",function(){
   $("resetBox").innerHTML='<p class="alerta bad">Isso apaga diagnóstico, registros, inventário, fotos e listas deste aparelho.</p>'+
    '<div class="acoes"><button type="button" class="btn perigo" id="btnResetConfirma">Sim, apagar tudo</button>'+
    '<button type="button" class="btn" id="btnResetCancela">Cancelar</button></div>';
   $("btnResetConfirma").addEventListener("click",function(){
     state=padrao();diagTemp=null;modoAtual="";
     try{localStorage.removeItem(KEY);localStorage.removeItem(OLD)}catch(e){}
     save();$("resetBox").innerHTML="";renderTudo();});
   $("btnResetCancela").addEventListener("click",function(){$("resetBox").innerHTML=""});});
}

// ---------- Navegação ----------
function trocarAba(nome){
 document.querySelectorAll(".menu-btn").forEach(function(b){
   b.classList.toggle("ativo",b.getAttribute("data-aba")===nome);});
 document.querySelectorAll(".aba").forEach(function(s){
   s.classList.toggle("oculto",s.id!=="aba-"+nome);});
}
document.querySelectorAll(".menu-btn").forEach(function(b){
 b.addEventListener("click",function(){trocarAba(b.getAttribute("data-aba"));window.scrollTo(0,0);});});

function renderTudo(){
 renderDiagnostico();renderRetomada();renderHoje();renderSemana();
 renderDestralhe();renderCasa();renderCompras();renderRegistro();renderGuia();
}
ligarFormularios();
renderTudo();
})();
