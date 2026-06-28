const PHONE = "5493516743205";

/* =========================
   WHATSAPP
========================= */

function buy(servicio, cantidad){

const mensaje =
`*RZ STORE ⚡*

¡Bienvenido/a! 👋

Seleccionaste un servicio de nuestra tienda.

📦 Servicio: ${servicio}
🔢 Cantidad: ${cantidad}

En breve te enviaremos los datos de pago y más información.

¡Gracias por elegir RZ STORE! ⚡`;

const url =
`https://wa.me/${PHONE}?text=${encodeURIComponent(mensaje)}`;

window.open(url,"_blank");
}

/* =========================
   INSTAGRAM
========================= */

const instagramSections = [

{
title:"👤 SEGUIDORES",
groups:[
{
subtitle:"CANTIDADES BAJAS",
items:[
["100 seguidores","$700","Seguidores","100"],
["500 seguidores","$1300","Seguidores","500"],
["700 seguidores","$1265","Seguidores","700"]
]
},
{
subtitle:"LISTA DE SEGUIDORES CON PROMO",
items:[
["1.000 seguidores","$1950","Seguidores","1000"],
["2.000 seguidores","$2500","Seguidores","2000"],
["3.000 seguidores","$3300","Seguidores","3000"],
["4.000 seguidores","$4200","Seguidores","4000"],
["5.000 seguidores ⭐","$5400","Seguidores","5000"]
]
},
{
subtitle:"CANTIDADES ALTAS",
items:[
["10.000 seguidores","$12.075","Seguidores","10000"],
["20.000 seguidores ⭐","$24.150","Seguidores","20000"]
]
}
],
footer:"⭐ MEJOR PRECIO ⭐"
},

{
title:"❤️ LIKES",
groups:[
{
subtitle:"CANTIDADES BAJAS",
items:[
["100 likes","$250","Likes","100"],
["500 likes","$750","Likes","500"],
["1.000 likes","$1400","Likes","1000"]
]
},
{
subtitle:"LISTA DE LIKES CON PROMO",
items:[
["2.000 likes","$2600","Likes","2000"],
["3.000 likes","$3800","Likes","3000"],
["5.000 likes","$6000","Likes","5000"],
["10.000 likes","$11.000","Likes","10000"],
["20.000 likes","$20.000","Likes","20000"]
]
},
{
subtitle:"CANTIDADES ALTAS",
items:[
["50.000 likes","$45.000","Likes","50000"],
["100.000 likes 🔥","$85.000","Likes","100000"]
]
}
],
footer:"🔥 MEJOR PRECIO 🔥"
},

{
title:"👁️ VISTAS",
groups:[
{
subtitle:"NUEVOS PRECIOS",
items:[
["1.000 vistas","$200","Vistas","1000"],
["5.000 vistas","$900","Vistas","5000"],
["10.000 vistas","$1.700","Vistas","10000"],
["20.000 vistas","$3.000","Vistas","20000"],
["30.000 vistas","$4.200","Vistas","30000"],
["50.000 vistas","$6.500","Vistas","50000"],
["100.000 vistas","$12.000","Vistas","100000"],
["200.000 vistas","$22.000","Vistas","200000"],
["500.000 vistas","$50.000","Vistas","500000"],
["1.000.000 vistas 🚀","$90.000","Vistas","1000000"]
]
}
],
footer:"🚀 MEJOR OFERTA 🚀"
}

];

/* =========================
   DIAMANTES
========================= */

const diamantesSections = [

{
title:"🔥 INFINITO",
groups:[
{
subtitle:"ILIMITADO",
items:[
["💎 100 + 10","$1.480","Diamantes","100 + 10"],
["💎 310 + 31","$4.650","Diamantes","310 + 31"],
["💎 520 + 52","$6.700","Diamantes","520 + 52"],
["💎 1.060 + 106","$11.800","Diamantes","1060 + 106"],
["💎 2.180 + 218","$23.700","Diamantes","2180 + 218"],
["💎 5.600 + 560","$58.000","Diamantes","5600 + 560"]
]
}
]
},

{
title:"⏳ LIMITADO",
groups:[
{
subtitle:"1 POR 🆔",
items:[
["110 💎","$1.100","Diamantes","110"],
["341 💎","$3.200","Diamantes","341"],
["572 💎","$5.000","Diamantes","572"],
["1166 💎","$9.800","Diamantes","1166"],
["2398 💎","$18.300","Diamantes","2398"],
["6160 💎","$43.500","Diamantes","6160"]
]
}
]
},

{
title:"💳 TARJETAS Y PASES",
groups:[
{
subtitle:"SERVICIOS",
items:[
["💳 MENSUAL","$13.500","Tarjeta Mensual","Mensual"],
["💳 SEMANAL","$3.500","Tarjeta Semanal","Semanal"],
["EVO PASS 7 DÍAS","$1.800","Evo Pass","7 días"],
["EVO PASS 30 DÍAS","$4.000","Evo Pass","30 días"],
["PASE BOOYAH 🎁","$2.700","Pase Booyah","Booyah"]
]
}
]
}

];

/* =========================
   GENERADOR
========================= */

function createSection(containerId,data){

const container =
document.getElementById(containerId);

data.forEach(section=>{

const category =
document.createElement("div");

category.className = "category";

const title =
document.createElement("h3");

title.textContent = section.title;

category.appendChild(title);

section.groups.forEach(group=>{

const mini =
document.createElement("div");

mini.className = "mini-title";

mini.textContent = group.subtitle;

category.appendChild(mini);

group.items.forEach(item=>{

const product =
document.createElement("div");

product.className = "product";

product.innerHTML = `
<div class="product-info">
<span class="product-name">${item[0]}</span>
<span class="product-price">${item[1]}</span>
</div>
<button class="buy-btn">
Comprar
</button>
`;

product
.querySelector(".buy-btn")
.addEventListener("click",()=>{

buy(item[2],item[3]);

});

category.appendChild(product);

});

});

if(section.footer){

const footer =
document.createElement("div");

footer.className = "best-price";

footer.textContent = section.footer;

category.appendChild(footer);

}

container.appendChild(category);

});

}

createSection(
"instagram-products",
instagramSections
);

createSection(
"diamantes-products",
diamantesSections
);
