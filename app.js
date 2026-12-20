const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const defaults = {
  precision:{'Sensibilidade do painel':100},
  precisionEnabled:true,
  slow:{'Velocidade de treino':50,'Controle de câmera':65,'Movimentação lateral':55},
  optimization:{'FPS Boost Pro':false,'Anti-Lag':false,'Ultra FPS 144Hz':false,'Liberar RAM':false,'Rede Turbo':false,'Bateria Estável':false,'Sensibilidade Touch':false,'GPU Turbo':false,'Modo Internet':false},
  training:false, slowActive:false, profile:'Precisão'
};
let state;
try { state = {...defaults,...JSON.parse(localStorage.getItem('lc-optimizer-state')||'{}')}; }
catch { state = structuredClone(defaults); }
state.precision = {'Sensibilidade do painel': Number(state.precision?.['Sensibilidade do painel'] ?? 100)};
state.precisionEnabled = state.precisionEnabled !== false;
state.slow = {...defaults.slow,...state.slow};
state.optimization = {...defaults.optimization,...state.optimization};
function save(){localStorage.setItem('lc-optimizer-state',JSON.stringify(state));}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900);}
function renderSliders(target, values, prefix){
  const el=$(target);el.innerHTML='';
  Object.entries(values).forEach(([name,value])=>{
    const min=0,max=200;
    const wrap=document.createElement('div');wrap.className='control';
    wrap.innerHTML=`<div class="control-head"><label>${name}</label><output>${value}</output></div><input type="range" min="${min}" max="${max}" value="${value}" aria-label="${name}">`;
    const input=wrap.querySelector('input'),out=wrap.querySelector('output');
    input.style.setProperty('--fill',`${value/2}%`);
    input.addEventListener('input',()=>{out.value=input.value;input.style.setProperty('--fill',`${Number(input.value)/2}%`);state[prefix][name]=Number(input.value);save();});
    el.append(wrap);
  });
}
const optItems=[
 ['◴','FPS Boost Pro','Lista de verificações para desempenho gráfico.'],
 ['ϟ','Anti-Lag','Dicas para reduzir tarefas em segundo plano.'],
 ['⌃','Ultra FPS 144Hz','Verifique a taxa de atualização nas configurações do Android.'],
 ['▣','Liberar RAM','Veja quais aplicativos podem ser fechados manualmente.'],
 ['⌁','Rede Turbo','Dicas para melhorar a estabilidade da conexão.'],
 ['▱','Bateria Estável','Acompanhe o uso de bateria e o modo de economia.'],
 ['◎','Sensibilidade Touch','Atalho informativo para opções de toque do aparelho.'],
 ['▤','GPU Turbo','Dica para conferir as opções de desempenho do fabricante.'],
 ['♧','Modo Internet','Lembrete para verificar qualidade e estabilidade da rede.']
];
const list=$('#optimization-list');
optItems.forEach(([icon,name,desc])=>{
 const row=document.createElement('div');row.className='opt-row';
 row.innerHTML=`<div class="opt-icon">${icon}</div><div class="opt-copy"><b>${name}</b><small>${desc}</small></div><label class="switch"><input type="checkbox" aria-label="${name}"><span></span></label>`;
 const input=row.querySelector('input');input.checked=!!state.optimization[name];
 input.addEventListener('change',()=>{state.optimization[name]=input.checked;save();toast(input.checked?'Preferência ativada':'Preferência desativada');});
 list.append(row);
});
$$('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{
 $$('.nav-item').forEach(b=>b.classList.toggle('active',b===btn));
 $$('.page').forEach(p=>p.classList.toggle('active',p.id===btn.dataset.target));
 window.scrollTo({top:0,behavior:'smooth'});
}));
const precisionSlider=$('#precision-main-slider');
const precisionValue=$('#precision-main-value');
const profileName=$('#selected-profile-name');
const profileValues={'Equilibrado':75,'Precisão':90,'Puxada de capa':100};
function updatePrecisionSlider(value){
  const v=Math.max(0,Math.min(100,Number(value)||0));
  precisionSlider.value=v;precisionValue.value=v;
  precisionSlider.style.setProperty('--fill',`${v}%`);
  state.precision['Sensibilidade do painel']=v;save();
}
function updatePrecisionStatus(){
  const on=!!state.precisionEnabled;
  $('#precision-status-text').textContent=on?'ATIVADO':'DESATIVADO';
  $('#precision-status-dot').parentElement.classList.toggle('off',!on);
  $('#precision-toggle').textContent=on?'DESATIVAR PRECISION':'ATIVAR PRECISION';
  $('#precision-toggle').setAttribute('aria-pressed',String(on));
}
function updateProfileUI(){
  $$('#precision .profile').forEach(btn=>btn.classList.toggle('selected',btn.dataset.profile===state.profile));
  profileName.textContent=state.profile;
}
precisionSlider.value=state.precision['Sensibilidade do painel'];
precisionValue.value=precisionSlider.value;
precisionSlider.style.setProperty('--fill',`${precisionSlider.value}%`);
precisionSlider.addEventListener('input',()=>{
  precisionValue.value=precisionSlider.value;
  precisionSlider.style.setProperty('--fill',`${precisionSlider.value}%`);
  state.precision['Sensibilidade do painel']=Number(precisionSlider.value);save();
});
$('#precision-toggle').addEventListener('click',()=>{
  state.precisionEnabled=!state.precisionEnabled;save();updatePrecisionStatus();
  toast(state.precisionEnabled?'Precision ativado':'Precision desativado');
});
$$('#precision .profile').forEach(btn=>btn.addEventListener('click',()=>{
  state.profile=btn.dataset.profile;updatePrecisionSlider(profileValues[state.profile]);updateProfileUI();
  toast('Perfil '+state.profile+' selecionado');
}));
$('#reset-precision').addEventListener('click',()=>{
  state.precision={'Sensibilidade do painel':100};state.profile='Precisão';state.precisionEnabled=true;
  save();updatePrecisionSlider(100);updateProfileUI();updatePrecisionStatus();
  toast('Valores padrão restaurados');
});
updateProfileUI();updatePrecisionStatus();
const slowToggle=$('#slow-active-toggle');
function updateSlowStatus(){
  const active=!!state.slowActive;
  $('#slow-status-text').textContent=active?'ATIVO':'DESATIVADO';
  $('#slow-status-dot').classList.toggle('is-active',active);
  slowToggle.checked=active;
  slowToggle.setAttribute('aria-label',active?'Desativar painel Boneco Lento LC':'Ativar painel Boneco Lento LC');
}
slowToggle.addEventListener('change',e=>{state.slowActive=e.target.checked;save();updateSlowStatus();toast(state.slowActive?'Painel Boneco Lento LC ativado':'Painel Boneco Lento LC desativado');});
updateSlowStatus();
function deviceRows(){
 const ua=navigator.userAgent||'Não informado';
 const android=(ua.match(/Android\s[\d.]+/i)||[])[0]||'Não identificado';
 const platform=navigator.userAgentData?.platform||navigator.platform||'Não informado';
 const modelMatch=ua.match(/Android[^;]*;\s*([^;)]+)/i);
 const model=modelMatch?.[1]?.replace(/Build\/.*/i,'').trim()||'Não disponibilizado pelo navegador';
 const rows=[
  ['Modelo / identificação',model],
  ['Sistema',android],
  ['Plataforma',platform],
  ['Navegador',navigator.userAgentData?.brands?.map(x=>x.brand+' '+x.version).join(', ')||'Informação limitada'],
  ['Memória aproximada',navigator.deviceMemory?`${navigator.deviceMemory} GB (estimativa)`: 'Não disponibilizada'],
  ['Núcleos lógicos',navigator.hardwareConcurrency?String(navigator.hardwareConcurrency):'Não disponibilizado'],
  ['Resolução da tela',`${screen.width} × ${screen.height}`],
  ['Área disponível',`${window.innerWidth} × ${window.innerHeight}`],
  ['Idioma',navigator.language||'Não informado']
 ];
 $('#device-info').innerHTML=rows.map(([k,v])=>`<div class="device-row"><span>${k}</span><b>${v}</b></div>`).join('');
}
deviceRows();window.addEventListener('resize',deviceRows);
$('#share-app').addEventListener('click',async()=>{
 const data={title:'LC OPTIMIZER',text:'Conheça o LC OPTIMIZER — LC Team',url:location.href};
 try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);toast('Link copiado');}}
 catch(e){if(e.name!=='AbortError')toast('Compartilhamento indisponível neste navegador');}
});
if('serviceWorker' in navigator && location.protocol!=='file:'){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
