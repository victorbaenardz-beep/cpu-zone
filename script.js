/* =========================
   CPU-ZONE
   ========================= */
const PROFILE = {
  name: "Victor Baena Rodriguez",
  email: "victorXbaena77@gmail.com",
  showEmail: true,
  subject: "Arquitectura de Computadoras",
  institution: "Instituto Tecnológico de Saltillo"
};

const processors = [
  {id:"i9-14900k",range:"alta",brand:"Intel",name:"Core i9-14900K",family:"Core i9 · 14ª Gen",arch:"Raptor Lake Refresh",cores:24,threads:32,base:"3.2 GHz",boost:"6.0 GHz",cache:"36 MB L3",socket:"LGA1700",tdp:"125 W",memory:"DDR4 / DDR5",pcie:"5.0",gaming:94,work:98,tag:"Flagship híbrido"},
  {id:"i7-14700k",range:"alta",brand:"Intel",name:"Core i7-14700K",family:"Core i7 · 14ª Gen",arch:"Raptor Lake Refresh",cores:20,threads:28,base:"3.4 GHz",boost:"5.6 GHz",cache:"33 MB L3",socket:"LGA1700",tdp:"125 W",memory:"DDR4 / DDR5",pcie:"5.0",gaming:92,work:94,tag:"Equilibrio"},
  {id:"i5-14600k",range:"media",brand:"Intel",name:"Core i5-14600K",family:"Core i5 · 14ª Gen",arch:"Raptor Lake Refresh",cores:14,threads:20,base:"3.5 GHz",boost:"5.3 GHz",cache:"24 MB L3",socket:"LGA1700",tdp:"125 W",memory:"DDR4 / DDR5",pcie:"5.0",gaming:89,work:88,tag:"Gama media alta"},
  {id:"ultra9-285k",range:"alta",brand:"Intel",name:"Core Ultra 9 285K",family:"Core Ultra 9",arch:"Arrow Lake",cores:24,threads:24,base:"3.7 GHz",boost:"5.7 GHz",cache:"36 MB L3",socket:"LGA1851",tdp:"125 W",memory:"DDR5",pcie:"5.0",gaming:93,work:97,tag:"Nueva plataforma"},
  {id:"r9-9950x",range:"alta",brand:"AMD",name:"Ryzen 9 9950X",family:"Ryzen 9 · 9000 Series",arch:"Zen 5",cores:16,threads:32,base:"4.3 GHz",boost:"5.7 GHz",cache:"64 MB L3",socket:"AM5",tdp:"170 W",memory:"DDR5",pcie:"5.0",gaming:95,work:100,tag:"Productividad"},
  {id:"r7-9800x3d",range:"alta",brand:"AMD",name:"Ryzen 7 9800X3D",family:"Ryzen 7 · 9000 Series",arch:"Zen 5 + 3D V-Cache",cores:8,threads:16,base:"4.7 GHz",boost:"5.2 GHz",cache:"96 MB L3",socket:"AM5",tdp:"120 W",memory:"DDR5",pcie:"5.0",gaming:100,work:89,tag:"Gaming"},
  {id:"r7-7800x3d",range:"alta",brand:"AMD",name:"Ryzen 7 7800X3D",family:"Ryzen 7 · 7000 Series",arch:"Zen 4 + 3D V-Cache",cores:8,threads:16,base:"4.2 GHz",boost:"5.0 GHz",cache:"96 MB L3",socket:"AM5",tdp:"120 W",memory:"DDR5",pcie:"5.0",gaming:98,work:80,tag:"Gaming AM5"},
  {id:"r5-9600x",range:"media",brand:"AMD",name:"Ryzen 5 9600X",family:"Ryzen 5 · 9000 Series",arch:"Zen 5",cores:6,threads:12,base:"3.9 GHz",boost:"5.4 GHz",cache:"32 MB L3",socket:"AM5",tdp:"65 W",memory:"DDR5",pcie:"5.0",gaming:87,work:78,tag:"Eficiencia"},
  {id:"i3-12100f",range:"entrada",brand:"Intel",name:"Core i3-12100F",family:"Core i3 · 12ª Gen",arch:"Alder Lake",cores:4,threads:8,base:"3.3 GHz",boost:"4.3 GHz",cache:"12 MB L3",socket:"LGA1700",tdp:"58 W",memory:"DDR4 / DDR5",pcie:"5.0",gaming:62,work:48,tag:"Entrada (sin gráficos)"},
  {id:"r5-5600",range:"entrada",brand:"AMD",name:"Ryzen 5 5600",family:"Ryzen 5 · 5000 Series",arch:"Zen 3",cores:6,threads:12,base:"3.5 GHz",boost:"4.4 GHz",cache:"32 MB L3",socket:"AM4",tdp:"65 W",memory:"DDR4",pcie:"4.0",gaming:70,work:58,tag:"Entrada / gran valor"}
];
function chipSVG(p){
  const c = p.brand === "AMD" ? ["#ff4d4f", "#7a0c10"] : ["#2aa3ff", "#003c71"];
  let pins = "";
  for(let i = 0; i < 9; i++){
    const o = 125 + i * 18;
    pins += `<rect x="${o}" y="42" width="6" height="18" fill="#9aa4b2"/>
             <rect x="${o}" y="240" width="6" height="18" fill="#9aa4b2"/>
             <rect x="92" y="${o - 65}" width="18" height="6" fill="#9aa4b2"/>
             <rect x="290" y="${o - 65}" width="18" height="6" fill="#9aa4b2"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/>
    </linearGradient></defs>
    <rect width="400" height="300" fill="#0d1117"/>
    ${pins}
    <rect x="110" y="60" width="180" height="180" rx="18" fill="url(#g)"/>
    <rect x="132" y="82" width="136" height="136" rx="10" fill="#161b22" stroke="#ffffff33"/>
    <text x="200" y="140" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#fff">${p.brand}</text>
    <text x="200" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#cbd5e1">${p.name.replace("Core ", "")}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
processors.forEach(p => p.img = p.photo || chipSVG(p));
const mlSearch=q=>"https://listado.mercadolibre.com.mx/"+q.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const mlUrl=p=>p.ml||mlSearch("procesador "+p.name);
const memories = [
  {id:"ddr4",q:"memoria ram ddr4",name:"DDR4",type:"DDR4",tag:"Memoria de escritorio",capacity:"4–32 GB por módulo",speed:"2133–3200+ MT/s",voltage:"1.2 V",use:"PC de escritorio",desc:"Generación madura y muy extendida, todavía presente en numerosas plataformas."},
  {id:"ddr5",q:"memoria ram ddr5",name:"DDR5",type:"DDR5",tag:"Nueva generación",capacity:"8–64+ GB por módulo",speed:"4800 MT/s en adelante",voltage:"1.1 V",use:"PC modernos",desc:"Mayor ancho de banda y nuevas funciones de gestión de energía frente a DDR4."},
  {id:"lpddr5",name:"LPDDR5",type:"LPDDR5",tag:"Bajo consumo",capacity:"Integrada en equipos",speed:"Hasta 6400 MT/s",voltage:"≈1.05 V",use:"Portátiles y móviles",desc:"Memoria orientada a eficiencia energética y dispositivos compactos."},
  {id:"sodimm",q:"memoria ram so-dimm laptop",name:"SO-DIMM",type:"SO-DIMM",tag:"Formato físico",capacity:"4–64 GB por módulo",speed:"DDR4 2133–3200 · DDR5 4800+ MT/s",voltage:"1.2 V (DDR4) / 1.1 V (DDR5)",use:"Laptops / mini PC",desc:"Formato físico compacto para equipos portátiles y sistemas pequeños."},
  {id:"cache",name:"Memoria caché (L1/L2/L3)",type:"Caché",tag:"Jerarquía de memoria",capacity:"KB a decenas de MB",speed:"Cercana a la velocidad del CPU",voltage:"Según el chip",use:"Reducir la latencia de acceso",desc:"Memoria SRAM integrada en el procesador. L1 es la más rápida y pequeña; L3 es la más grande y se comparte entre núcleos."},
  {id:"rom",name:"ROM / Firmware",type:"ROM",tag:"No volátil",capacity:"KB a pocos MB",speed:"Lectura lenta frente a la RAM",voltage:"Según el chip",use:"BIOS/UEFI y arranque",desc:"Memoria no volátil que guarda el firmware que inicia el equipo antes de cargar el sistema operativo."}
];

const ranges = [
  {icon:"🟢",title:"Gama de entrada",desc:"Para ofimática, navegación, clases y tareas cotidianas.",items:["Costo contenido","Consumo moderado","Uso general"]},
  {icon:"🔵",title:"Gama media",desc:"Equilibrio entre precio y rendimiento para programación, edición ligera y gaming.",items:["Mejor relación precio/rendimiento","Gaming 1080p","Multitarea"]},
  {icon:"🟣",title:"Gama alta",desc:"Para gaming exigente, creación de contenido, renderizado y cargas profesionales.",items:["Muchos núcleos","Alto rendimiento","Plataformas avanzadas"]}
];

const syllabus = [
  {unit:"Unidad 1 · Arquitectura de Computadoras",title:"Arquitecturas de cómputo",topics:[
    ["1.1 Modelos de arquitecturas de cómputo",["1.1.1 Clásicas","1.1.2 Segmentadas","1.1.3 De multiprocesamiento"]],
    ["1.2 Análisis de los componentes",["1.2.1 Arquitecturas","1.2.1.1 Unidad Central de Procesamiento","1.2.1.2 Unidad Aritmética Lógica","1.2.1.3 Registros","1.2.1.4 Buses","1.2.2 Memoria","1.2.2.1 Conceptos básicos del manejo de la memoria","1.2.2.2 Memoria principal","1.2.2.3 Memoria caché","1.2.3 Manejo de la entrada/salida","1.2.3.1 Módulos de entrada/salida","1.2.3.2 Entrada/salida programada","1.2.3.3 Entrada/salida mediante interrupciones","1.2.3.4 Acceso directo a memoria","1.2.3.5 Canales y procesadores de entrada/salida","1.2.4 Buses","1.2.4.1 Tipos de buses","1.2.4.2 Estructura de los buses","1.2.4.3 Jerarquías de buses","1.2.5 Interrupciones"]]
  ]},
  {unit:"Unidad 2 · Arquitectura de Computadoras",title:"Estructura y funcionamiento de la Unidad Central de Procesamiento",topics:[
    ["2.1 Organización del procesador",[]],
    ["2.2 Estructura de registros",["2.2.1 Registros visibles para el usuario","2.2.2 Registros de control y de estados","2.2.3 Ejemplos de registros de CPU reales"]],
    ["2.3 El ciclo de instrucción",["2.3.1 Ciclo Fetch-Decode-Execute","2.3.2 Segmentación de instrucciones","2.3.3 Conjunto de instrucciones. Características y funciones","2.3.4 Modos de direccionamiento"]],
    ["2.4 Casos de estudio de CPU reales",[]]
  ]},
  {unit:"Unidad 3 · Arquitectura de Computadoras",title:"Chip Set, aplicaciones y ambientes de servicio",topics:[
    ["3.1 Chip Set",["3.1.1 Unidad central de procesamiento (CPU)","3.1.2 Controlador de Bus","3.1.3 Puertas de Entrada/Salida E/S","3.1.4 Controlador de Interrupciones","3.1.5 Controlador de acceso directo a memoria (DMA)","3.1.6 Circuitos de temporización","3.1.7 Circuitos de control","3.1.8 Controles de video"]],
    ["3.2 Aplicaciones",["3.2.1 Entrada / Salida","3.2.2 Almacenamiento","3.2.3 Fuentes de Alimentación"]],
    ["3.3 Ambientes de Servicio",["3.3.1 Negocios","3.3.2 Industria","3.3.3 Comercio electrónico"]],
    ["3.4 Sistemas de memoria (compartida)",["3.4.1 Redes de interconexión dinámica (indirecta)","3.4.1.1 Medio compartido","3.4.1.2 Conmutados"]],
    ["3.5 Sistema de memoria distribuida",["3.5.1 Redes de interconexión estáticas","3.5.2 Multicomputadores"]],
    ["3.6 Casos para estudios",[]]
  ]},
  {unit:"Unidad 4 · Procesamiento Paralelo",title:"Procesamiento paralelo y sistemas de memoria",topics:[
    ["4.1 Aspectos básicos de la computación paralela",[]],
    ["4.2 Tipos de computación paralela",["4.2.1 Clasificación","4.2.2 Arquitectura de computadores secuenciales","4.2.3 Organización de direcciones de memoria"]],
    ["4.3 Sistema de memoria compartida / multiprocesadores",["4.3.1 Redes de interconexión dinámica (indirecta)","4.3.1.1 Medio compartido","4.3.1.2 Conmutados"]],
    ["4.4 Sistema de memoria distribuida / multicomputadores",["4.4.1 Redes de interconexión estáticas"]],
    ["4.5 Casos para estudios",[]]
  ]}
];

const TOPIC_INFO={
"1.1":"Formas de organizar un computador: la arquitectura clásica (Von Neumann), las segmentadas, que ejecutan varias instrucciones a la vez, y las de multiprocesamiento, con varios procesadores.",
"1.2":"Estudia las partes que forman un computador (CPU, ALU, registros, buses, memoria y entrada/salida) y cómo se comunican entre sí.",
"2.1":"Cómo está construida la CPU por dentro: unidad de control, ALU, registros y las rutas de datos que los conectan.",
"2.2":"Los registros son memorias muy rápidas dentro de la CPU. Unos los usa el programador y otros sirven a la CPU para controlar su estado.",
"2.3":"Pasos que sigue la CPU con cada instrucción: buscarla, decodificarla y ejecutarla, junto con la segmentación y los modos de direccionamiento.",
"2.4":"Análisis de procesadores comerciales para ver cómo se aplican en la práctica los conceptos de la unidad.",
"3.1":"Conjunto de circuitos de la placa base que coordina la CPU con la memoria y los dispositivos: controladores de bus, E/S, interrupciones, DMA, temporización y video.",
"3.2":"Usos del hardware del sistema: entrada/salida, almacenamiento y fuentes de alimentación.",
"3.3":"Entornos donde se usan los equipos (negocios, industria y comercio electrónico), cada uno con distintas necesidades de rendimiento y confiabilidad.",
"3.4":"Multiprocesadores donde todos los procesadores acceden a una misma memoria, conectados mediante redes de interconexión dinámicas.",
"3.5":"Cada procesador tiene su propia memoria y se comunican enviando mensajes por redes de interconexión estáticas (multicomputadores).",
"3.6":"Ejemplos reales para aplicar los temas de chip set y de memoria compartida y distribuida.",
"4.1":"Resolver un problema dividiéndolo en partes que se ejecutan al mismo tiempo para reducir el tiempo total.",
"4.2":"Cómo se clasifican los sistemas paralelos y cómo se organizan sus direcciones de memoria, comparados con los computadores secuenciales.",
"4.3":"Procesadores que comparten un único espacio de memoria, conectados por redes dinámicas de medio compartido o conmutadas.",
"4.4":"Computadores con memoria local que se comunican entre sí por mensajes a través de redes estáticas.",
"4.5":"Ejemplos de sistemas paralelos reales para aplicar lo aprendido en la unidad."
};
let compareIds=[];
const $=id=>document.getElementById(id);

function escapeHTML(v){return String(v).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
function toast(msg){$("toast").textContent=msg;$("toast").style.display="block";clearTimeout(window._toast);window._toast=setTimeout(()=>$("toast").style.display="none",2200);}
function nav(h){if(location.hash.slice(1)===h)route();else location.hash=h;}
function showSection(id){nav(id);}
function openCPU(id){nav("cpu-"+id);}
function openMemory(id){nav("mem-"+id);}
function openCompare(){if(compareIds.length!==2){toast("Selecciona exactamente 2 CPUs para comparar.");return;}nav("comparar");}
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||"inicio";
  document.querySelectorAll(".page-section").forEach(x=>x.classList.remove("active-section"));
  document.querySelectorAll(".overlay-page").forEach(x=>x.classList.remove("show"));
  let tab=h;
  if(h.startsWith("cpu-")){tab="procesadores";viewCPU(h.slice(4));}
  else if(h==="comparar"){tab="procesadores";viewCompare();}
  else if(h.startsWith("mem-")){tab="memorias";viewMemory(h.slice(4));}
  else if($(h)&&$(h).classList.contains("page-section"))$(h).classList.add("active-section");
  else{$("inicio").classList.add("active-section");tab="inicio";}
  document.querySelectorAll(".nav-links button").forEach(b=>{const on=b.dataset.section===tab;b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
  window.scrollTo({top:0});
  closeMobileMenu();
}
function toggleMobileMenu(){
  const on=document.querySelector(".nav-links").classList.toggle("mobile-open");document.querySelector(".mobile-menu").setAttribute("aria-expanded",on);
}
function closeMobileMenu(){document.querySelector(".nav-links").classList.remove("mobile-open");document.querySelector(".mobile-menu").setAttribute("aria-expanded","false");}

function renderProfile(){
  ["heroName","profileName"].forEach(id=>$(id).textContent=PROFILE.name);
  ["heroEmail","profileEmail"].forEach(id=>{$(id).textContent=PROFILE.showEmail?PROFILE.email:"";$(id).hidden=!PROFILE.showEmail;});
  const meta=[PROFILE.subject,PROFILE.institution,new Date().getFullYear()].filter(Boolean).join(" · ");
  $("profileSchool").textContent=[PROFILE.subject,PROFILE.institution].filter(Boolean).join(" · ");
  $("footerMeta").textContent="Proyecto académico"+(meta?" · "+meta:"");
}
function renderSyllabus(){
  $("syllabus").innerHTML=syllabus.map(u=>`<article class="unit">
    <div class="unit-head"><h3>${u.unit}</h3><p>${u.title}</p></div>
    ${u.topics.map(t=>`<div class="topic"><div class="topic-title">${t[0]}</div><p class="topic-desc">${TOPIC_INFO[t[0].split(" ")[0]]||""}</p>${t[0].startsWith("2.4")?`<button class="btn secondary" style="margin-top:9px" onclick="showSection('procesadores')">Ver procesadores</button>`:""}${t[1].length?`<details class="sub"><summary>Ver subtemas (${t[1].length})</summary><ul class="subtopics">${t[1].map(s=>`<li class="d${((s.match(/^[\d.]+/)||[""])[0].split(".").filter(Boolean).length)}">${s}</li>`).join("")}</ul></details>`:""}</div>`).join("")}
  </article>`).join("");
  $("unitCount").textContent=syllabus.length;
  $("topicCount").textContent=syllabus.reduce((n,u)=>n+u.topics.length,0);
}
function cpuCard(p){
  return `<article class="card">
    <div class="pic"><span class="brand-tag ${p.brand.toLowerCase()}">${p.brand}</span><img src="${p.img}" alt="${escapeHTML(p.name)}" onerror="imageFallback(this,'${p.brand}')"></div>
    <div class="card-body"><div class="family">${p.family} · ${p.arch}</div><h3>${escapeHTML(p.name)}</h3><div class="tagline">${p.tag}</div>
      <div class="specs"><div class="spec"><small>Núcleos</small><b>${p.cores}</b></div><div class="spec"><small>Hilos</small><b>${p.threads}</b></div><div class="spec"><small>Boost</small><b>${p.boost}</b></div><div class="spec"><small>Socket</small><b>${p.socket}</b></div></div>
      <div class="scores"><div class="score"><small>Gaming</small><b>${p.gaming}/100</b><div class="meter"><i style="width:${p.gaming}%"></i></div></div><div class="score"><small>Productividad</small><b>${p.work}/100</b><div class="meter"><i style="width:${p.work}%"></i></div></div></div>
      <div class="card-actions"><button class="btn secondary" onclick="openCPU('${p.id}')">Ver ficha</button><button class="btn primary" onclick="toggleCompare('${p.id}')">${compareIds.includes(p.id)?"✓ Comparando":"⚖ Comparar"}</button></div><a class="btn secondary buy" href="${mlUrl(p)}" target="_blank" rel="noopener">🛒 Comprar en Mercado Libre</a>
    </div>
  </article>`;
}
function renderCPUs(){
  const q=($("cpuSearch").value||"").toLowerCase().trim(), brand=$("cpuBrand").value, sort=$("cpuSort").value;
  let arr=processors.filter(p=>(brand==="all"||p.brand===brand)&&(!q||Object.values({...p,img:""}).join(" ").toLowerCase().includes(q)));
  arr.sort((a,b)=>sort==="gaming"?b.gaming-a.gaming:sort==="work"?b.work-a.work:sort==="cores"?b.cores-a.cores:(b.gaming+b.work)-(a.gaming+a.work));
  $("cpuGrid").innerHTML=arr.length?arr.map(cpuCard).join(""):`<div class="empty">No se encontraron procesadores.</div>`;
  $("cpuCount").textContent=processors.length;
  $("compareCount").textContent=compareIds.length;
}
function imageFallback(img,brand){img.onerror=null;img.src=chipSVG({brand:brand,name:"CPU"});}
function viewCPU(id){
  const p=processors.find(x=>x.id===id);if(!p){location.hash="procesadores";return;}
  $("detailContent").innerHTML=`<button class="back" onclick="showSection('procesadores')">← Volver a procesadores</button>
  <div class="detail-hero" style="margin-top:22px"><div class="detail-image"><img src="${p.img}" alt="${escapeHTML(p.name)}" onerror="imageFallback(this,'${p.brand}')"></div>
  <div><span class="badge">${p.brand} · ${p.family}</span><h1>${escapeHTML(p.name)}</h1><p class="notice">${p.arch}. ${p.tag}.</p><div class="score-big">${Math.round((p.gaming+p.work)/2)}<span style="font-size:15px;color:var(--muted)"> / 100 índice general</span></div><button class="btn primary" onclick="toggleCompare('${p.id}');openCPU('${p.id}')">${compareIds.includes(p.id)?"✓ En comparación":"⚖ Añadir al comparador"}</button> <a class="btn secondary" style="text-decoration:none;display:inline-block" href="${mlUrl(p)}" target="_blank" rel="noopener">🛒 Comprar en Mercado Libre</a></div></div>
  <div class="detail-grid">${[["Núcleos",p.cores],["Hilos",p.threads],["Base",p.base],["Boost",p.boost],["Caché",p.cache],["Socket",p.socket],["TDP",p.tdp],["Memoria",p.memory],["PCIe",p.pcie],["Gaming",p.gaming+"/100"],["Productividad",p.work+"/100"]].map(x=>`<div class="detail-stat"><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div>
  <div class="panel"><h2>Puntuaciones</h2><div class="barline"><span>Gaming</span><div class="bar"><i style="width:${p.gaming}%"></i></div><b>${p.gaming}</b></div><div class="barline"><span>Productividad</span><div class="bar"><i style="width:${p.work}%"></i></div><b>${p.work}</b></div><p class="notice">Índices editoriales para facilitar la comparación; no son benchmarks oficiales.</p></div>`;
  document.querySelectorAll(".page-section").forEach(s=>s.classList.remove("active-section"));$("detail").classList.add("show");window.scrollTo({top:0,behavior:"smooth"});
}
function toggleCompare(id){
  if(compareIds.includes(id)) compareIds=compareIds.filter(x=>x!==id);
  else if(compareIds.length<2) compareIds.push(id);
  else {toast("El comparador admite 2 CPUs.");return;}
  $("compareCount").textContent=compareIds.length;renderCPUs();
}
function viewCompare(){
  if(compareIds.length!==2){location.hash="procesadores";return;}
  const [a,b]=compareIds.map(id=>processors.find(p=>p.id===id));
  const rows=[["Gaming",a.gaming,b.gaming],["Productividad",a.work,b.work],["Núcleos",a.cores,b.cores],["Hilos",a.threads,b.threads],["Boost",a.boost,b.boost],["Caché",a.cache,b.cache],["Socket",a.socket,b.socket],["TDP",a.tdp,b.tdp],["Memoria",a.memory,b.memory],["PCIe",a.pcie,b.pcie]];
  $("compareContent").innerHTML=`<button class="back" onclick="showSection('procesadores')">← Volver</button> <button class="back" onclick="compareIds=[];renderCPUs();showSection('procesadores')">Limpiar selección</button><h2>Comparador de CPUs</h2><div class="compare-grid"><div class="compare-card"><img src="${a.img}" alt="${escapeHTML(a.name)}" onerror="imageFallback(this,'${a.brand}')"><h3>${a.name}</h3><span class="badge">${a.brand}</span></div><div class="compare-card"><img src="${b.img}" alt="${escapeHTML(b.name)}" onerror="imageFallback(this,'${b.brand}')"><h3>${b.name}</h3><span class="badge">${b.brand}</span></div></div><div class="panel"><table class="compare-table"><thead><tr><th>Característica</th><th>${a.name}</th><th>${b.name}</th></tr></thead><tbody>${rows.map(r=>{const n=typeof r[1]==="number"&&typeof r[2]==="number";return `<tr><th>${r[0]}</th><td class="${n&&r[1]>r[2]?"winner":""}">${r[1]}</td><td class="${n&&r[2]>r[1]?"winner":""}">${r[2]}</td></tr>`}).join("")}</tbody></table></div>`;
  document.querySelectorAll(".page-section").forEach(s=>s.classList.remove("active-section"));$("compare").classList.add("show");window.scrollTo({top:0,behavior:"smooth"});
}
function renderMemories(){
  const q=($("memorySearch").value||"").toLowerCase().trim(),type=$("memoryType").value;
  const arr=memories.filter(m=>(type==="all"||m.type===type)&&(!q||Object.values(m).join(" ").toLowerCase().includes(q)));
  $("memoryGrid").innerHTML=arr.map(m=>`<article class="card memory-card"><div class="pic"><div class="memory-icon">🧠</div></div><div class="card-body"><div class="family">${m.type}</div><h3>${m.name}</h3><div class="tagline">${m.tag}</div><div class="specs"><div class="spec"><small>Capacidad</small><b>${m.capacity}</b></div><div class="spec"><small>Velocidad</small><b>${m.speed}</b></div><div class="spec"><small>Uso</small><b>${m.use}</b></div><div class="spec"><small>Voltaje</small><b>${m.voltage}</b></div></div><button class="btn secondary" style="width:100%;margin-top:12px" onclick="openMemory('${m.id}')">Ver ficha</button>${m.q?`<a class="btn secondary buy" href="${mlSearch(m.q)}" target="_blank" rel="noopener">🛒 Comprar en Mercado Libre</a>`:""}</div></article>`).join("");
  $("memoryCount").textContent=memories.length;
}
function viewMemory(id){
  const m=memories.find(x=>x.id===id);if(!m){location.hash="memorias";return;}
  $("memoryDetailContent").innerHTML=`<button class="back" onclick="showSection('memorias')">← Volver a memorias</button><div class="panel" style="margin-top:22px"><div class="memory-icon">🧠</div><span class="badge">${m.type}</span><h2 style="font-size:44px;margin:10px 0">${m.name}</h2><p class="notice">${m.desc}</p>${m.q?`<p><a class="btn secondary" style="text-decoration:none;display:inline-block" href="${mlSearch(m.q)}" target="_blank" rel="noopener">🛒 Comprar en Mercado Libre</a></p>`:""}<div class="detail-grid">${[["Tipo",m.type],["Capacidad",m.capacity],["Velocidad",m.speed],["Voltaje",m.voltage],["Uso",m.use]].map(x=>`<div class="detail-stat"><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div></div>`;
  document.querySelectorAll(".page-section").forEach(s=>s.classList.remove("active-section"));$("memoryDetail").classList.add("show");window.scrollTo({top:0,behavior:"smooth"});
}
function renderRanges(){
  const keys=["entrada","media","alta"];
  $("rangeGrid").innerHTML=ranges.map((r,i)=>{
    const cpus=processors.filter(p=>p.range===keys[i]);
    return `<article class="range-card"><div class="range-icon">${r.icon}</div><h3>${r.title}</h3><p>${r.desc}</p><ul>${r.items.map(x=>`<li>${x}</li>`).join("")}</ul>${cpus.length?`<div class="range-cpus">${cpus.map(p=>`<button class="btn secondary" onclick="openCPU('${p.id}')">${escapeHTML(p.name)}</button>`).join("")}</div>`:""}</article>`;
  }).join("");
}

/* =========================
   PRÁCTICAS Y REPORTES
   Para agregar uno: copia el archivo a la carpeta practicas/ o reportes/
   y añade una línea en el arreglo correspondiente.
   ========================= */
const PRACTICAS=[
  {title:"Reporte de la práctica 1",file:"Reporte_Practica_1.pdf",desc:"Desarmado de un equipo de cómputo para identificar sus componentes: RAM, SSD, procesadores, fuente, disipador y tarjetas madre de distintas épocas.",date:"2026-10-15"},
  {title:"Reporte de procesadores",file:"Reporte_de_Procesadores.pdf",desc:"Identificación de tres procesadores Intel (Xeon, Pentium Dual-Core E2140 y Celeron D 352) con sus datos de etiqueta y tipo de zócalo.",date:"2026-10-15"},
  // {title:"Práctica 1: Título",file:"practica1.pdf",unit:"Unidad 1",desc:"Descripción breve.",date:"2026-11-26"},
];
const REPORTES=[
  {title:"Investigación de procesadores (CPU)",file:"Investigacion_de_Procesadores_Intel_AMD.pdf",desc:"Investigación de 10 procesadores Intel y 10 AMD, y selección de tres por gama (baja, media y alta)."},
  {title:"Gamas de equipos de cómputo",file:"Gamas_de_equipos_de_Computo.pdf",desc:"Clasificación de los equipos en gama baja, media y alta según procesador, RAM, almacenamiento y gráficos.",date:"2026-11-30"},
  {title:"Diseño de equipos",file:"Diseno_de_Equipos.pdf",desc:"Seis configuraciones de PC (dos por gama, una AMD y una Intel) con componentes compatibles.",date:"2026-11-30"},
  {title:"Cotización de equipos",file:"Cotizacion_de_equipos.pdf",desc:"Cotización preliminar de los seis equipos con proveedores de Saltillo y tiendas en línea.",date:"2026-11-30"},
  {title:"Memorias RAM",file:"Memorias_RAM.pdf",desc:"Comparación de DDR3, DDR4 y DDR5, compatibilidad y estado actual de DDR6.",date:"2026-11-30"},
];
function renderDocs(){
  [["practicas",PRACTICAS,"practiceList","Todavía no hay prácticas publicadas."],["reportes",REPORTES,"reportList","Todavía no hay reportes publicados."]].forEach(([dir,list,id,empty])=>{
    $(id).innerHTML=list.length?list.map(d=>{
      const url=dir+"/"+encodeURIComponent(d.file),img=/\.(png|jpe?g|gif|webp|svg)$/i.test(d.file);
      return `<div class="file-item"><div class="file-thumb">${img?`<img src="${url}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:10px">`:"📄"}</div><div class="file-meta"><strong>${escapeHTML(d.title||d.file)}</strong><small>${[d.unit,d.date].filter(Boolean).map(escapeHTML).join(" · ")}</small>${d.desc?`<small>${escapeHTML(d.desc)}</small>`:""}</div><div class="file-actions"><a href="${url}" target="_blank" rel="noopener">Abrir</a><a href="${url}" download>Descargar</a></div></div>`;
    }).join(""):`<div class="empty">${empty}</div>`;
  });
}

/* Inicio */
renderProfile();renderSyllabus();renderCPUs();renderMemories();renderRanges();
renderDocs();
document.querySelectorAll(".feature-card").forEach(c=>{c.tabIndex=0;c.setAttribute("role","button");c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();c.click();}});});
window.addEventListener("hashchange",route);
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const h=location.hash.slice(1);if(h.startsWith("cpu-")||h==="comparar")location.hash="procesadores";else if(h.startsWith("mem-"))location.hash="memorias";else closeMobileMenu();});
route();
