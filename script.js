document.title = "Sistema de Órdenes Restaurante";

/* ================= MENU ================= */
const menu = [

/* ===== ENTRADAS ===== */
{ name:"Tortillas con longaniza",price:30,category:"Entradas"},
{ name:"Tortillas con chorizo",price:30,category:"Entradas"},
{ name:"Tortillas de Harina",price:35,category:"Entradas"},
{ name:"Nachos",price:40,category:"Entradas", variants:[{name:"MEDIA", price:40}, {name:"COMPLETO", price:70}]},
{ name:"Papas",price:50,category:"Entradas"},
{ name:"Alitas Barbacoa",price:55,category:"Entradas"},
{ name:"Alitas Picantes",price:55,category:"Entradas"},
{ name:"Carpaccio",price:85,category:"Entradas", variants:[{name:"Lomito", price:85}, {name:"Ahumado", price:85}]},
{ name:"Queso Fundido",price:85,category:"Entradas", variants:[{name:"PUYAZO", price:85}, {name:"CAMARÓN", price:95}, {name:"CHORIZO", price:75}]},
{name:"Tabla de quesos, jamones y vino", price:190, category:"Entradas"},
{ name:"Tortillas con queso Chancol",price:35,category:"Entradas"},
{ name:"1 Libra de Chorizo Argentino",price:70,category:"Entradas"},

/* ===== PASTAS ===== */
{ name:"Pasta Alfredo",price:70,category:"Pastas", variants:[{name:"POLLO", price:70}, {name:"CAMARÓN", price:85}, {name:"MIXTA", price:90}]},
{ name:"Pasta a la Bolognesa",price:65,category:"Pastas"},

/* ===== SOPAS ===== */
{ name:"Sopa de Camarón",price:115,category:"Sopas"},
{ name:"Sopa de Huevos",price:55,category:"Sopas"},

/* ===== PLATOS ===== */
{ name:"Mojarra Frita",price:95,category:"Platos Fuertes"},

/* ===== TACOS ===== */
{ name:"Tacos",price:35,category:"Tacos", variants:[{name:"Res", price:35}, {name:"Pollo", price:35}, {name:"Pastor", price:35}]},
{ name:"La gringa",price:40,category:"Tacos", variants:[{name:"Res", price:40}, {name:"Pollo", price:40}, {name:"Pastor", price:40}]},
{ name:"Tacos de camarón",price:45,category:"Tacos"},
{ name:"Tacos de Puyazo",price:55,category:"Tacos"},
{ name:"Tacos de Arrachera",price:60,category:"Tacos"},
{ name:"Taquiza",price:100,category:"Tacos", notes:"12 tacos mixtos (pollo, res y pastor)"},

/* ===== WRAPS ===== */
{ name:"Wrap Búffalo",price:40,category:"Wraps"},
{ name:"Wraps Mexicana",price:40,category:"Wraps"},

/* ===== HAMBURGUESAS ===== */
{ name:"Hamburguesa de pollo",price:35,category:"Hamburguesas"},
{ name:"Hamburguesa de Res ANGUS!",price:40,category:"Hamburguesas"},
{ name:"Hamburguesa barbacoa",price:45,category:"Hamburguesas"},
{ name:"Hamburguesa ANGUS!",price:55,category:"Hamburguesas"},
{ name:"Hamburguesa Puyazo",price:60,category:"Hamburguesas"},
{ name:"Hamburguesa Mar y Tierra",price:75,category:"Hamburguesas"},

/* ===== ENSALADAS ===== */
{ name:"Ensalada Pollo y tocino", price:50, category:"Ensaladas"},
{ name:"Ensalada Chipotle", price:50, category:"Ensaladas"},
{ name:"Ensalada Lomito", price:50, category:"Ensaladas"},

/* ===== PARRILLA ===== */
{ name:"Churrasquito",price:45,category:"Parrilla",isGrill:true, variants:[{name:"4 onz", price:45}, {name:"8 onz", price:60}]},
{ name:"Pollo",price:60,category:"Parrilla",isGrill:true},
{ name:"Viuda",price:65,category:"Parrilla",isGrill:true},
{ name:"Brochetas de Camarón",price:75,category:"Parrilla",isGrill:true},
{ name:"Nuestras Costillas",price:65,category:"Parrilla",isGrill:true},
{ name:"Puyazo",price:65,category:"Parrilla",isGrill:true, variants:[{name:"4 onz", price:65}, {name:"8 onz", price:95}]},
{ name:"Churrasco de la Casa",price:100,category:"Parrilla",isGrill:true},
{ name:"Lomito",price:115,category:"Parrilla",isGrill:true},
{ name:"Arrachera",price:125,category:"Parrilla",isGrill:true},
{ name:"Mar y tierra",price:135,category:"Parrilla",isGrill:true, variants:[{name:"8 onz puyazo", price:135}, {name:"8 onz lomito", price:150}]},
{ name:"Mar y tierra Sartén",price:205,category:"Parrilla",isGrill:true},
{ name:"Camarones al ajillo",price:135,category:"Parrilla",isGrill:true},
{ name:"Sartén de mejillones",price:50,category:"Parrilla", variants:[{name:"6 mejillones", price:50}, {name:"12 mejillones", price:100}]},
{ name:"Asado de tira",price:145,category:"Parrilla",isGrill:true},
{ name:"New York Steak",price:190,category:"Parrilla",isGrill:true},
{ name:"TOMAHAWK",price:330,category:"Parrilla",isGrill:true},
{ name:"Porción de pan con ajo o tortillas", price:12, category:"Parrilla"},

/* ===== PARRILLADAS ===== */
{ name:"Parrillada Puyazo Culotte",price:165,category:"Parrilladas",isGrill:true,sidesCount:4},
{ name:"Parrillada Mar y Tierra",price:290,category:"Parrilladas",isGrill:true,sidesCount:4},
{ name:"Parrillada Mixta",price:265,category:"Parrilladas",isGrill:true,sidesCount:4},

/* ===== CEVICHE ===== */
{ name:"Ceviche", price:90, category:"Ceviche", variants:[{name:"Camarón", price:90}, {name:"Camarón y Cangrejo", price:100}]},
{ name:"Quesadillas", price:35, category:"Quesadillas", variants:[{name:"Barbacoa", price:35}, {name:"Mexicana", price:35}]},

/* ===== PANINIS ===== */
{ name:"Panini Pavo Aguacate", price:30, category:"Paninis"},
{ name:"Panini Hawaiano", price:30, category:"Paninis"},
{ name:"Panini Barbacoa", price:30, category:"Paninis"},
{ name:"Panini Pechuga de Pollo/Tocino", price:40, category:"Paninis"},
{ name:"Panini Chorizo Argentino", price:30, category:"Paninis"},
{ name:"Panini Carne Asada", price:35, category:"Paninis"},

/* ===== CENAS ===== */
{ name:"Cenas", price:40, category:"Cenas", isCena:true, variants:[{name:"Típica", price:40}, {name:"Pérgolas", price:60}]},

/* ===== POSTRES ===== */
{ name:"Flan de café",price:20,category:"Postres"},
{ name:"Crepas", price:20, category:"Postres", variants:[{name:"Nutella", price:20}, {name:"Nutella con Banano", price:25}, {name:"Especial con Helado", price:35}, {name:"Fresa", price:25}]},
{ name:"Pie de queso doble altura",price:25,category:"Postres"},
{ name:"Waffle",price:45,category:"Postres"},

/* ===== PIZZA ===== */
{ name:"Pizza", price:60, category:"Pizza", variants:[{name:"Pepperoni", price:60}, {name:"Jamón", price:60}, {name:"Barbacoa", price:60}, {name:"Hamburguesa", price:60}, {name:"Taco", price:60}, {name:"Margarita", price:60}, {name:"Churrasco", price:60}, {name:"Chorizo", price:60}, {name:"Vegetariana", price:60}, {name:"Hawaiana", price:60}]},

/* ===== PORKYTACOS (PorkyPérgolas) ===== */
{ name:"PorkyTacos", price:40, category:"Porky", variants:[{name:"Pastor", price:40}, {name:"Res", price:40}, {name:"Pollo", price:40}, {name:"Carnitas", price:40}, {name:"Lengua", price:40}, {name:"Chorizo", price:40}, {name:"Longaniza", price:40}, {name:"Chicharrón", price:40}, {name:"Camaron", price:50}]},
{ name:"Extra de queso", price:10, category:"Porky"},
{ name:"PorkyGringas", price:50, category:"Porky", variants:[{name:"Pastor", price:50}, {name:"Res", price:50}, {name:"Pollo", price:50}, {name:"Carnitas", price:50}, {name:"Lengua", price:50}, {name:"Chorizo", price:50}, {name:"Longaniza", price:50}, {name:"Chicharrón", price:50}, {name:"Camaron", price:60}]},

/* ===== BEBIDAS CALIENTES ===== */
{ name:"Café americano", price:12, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:12}, {name:"Grande", price:16}]},
{ name:"Capuchino", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Capuchino latte", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Capuchino vainilla", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Makaccino", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Vainilla latte", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Chocolate caliente", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},
{ name:"Chocolate vainilla", price:15, category:"Bebidas Calientes", variants:[{name:"Pequeño", price:15}, {name:"Grande", price:25}]},

/* ===== BEBIDAS FRIAS ===== */
{ name:"Licuados", price:25, category:"Bebidas Frías", variants:[{name:"Banano", price:25}, {name:"Papaya", price:25}, {name:"Melón", price:25}, {name:"Piña", price:25}, {name:"Fresas", price:25}, {name:"Mixtos", price:25}], notes:"Indicar si es con Agua o Leche"},
{ name:"Frapuchino", price:25, category:"Bebidas Frías", variants:[{name:"Oreo", price:25}, {name:"Moka", price:25}, {name:"Vainilla", price:25}, {name:"Caramelo", price:25}, {name:"Chicle", price:25}]},
{ name:"Smoothies", price:25, category:"Bebidas Frías", variants:[{name:"Fresa", price:25}, {name:"Mango Naranja", price:25}, {name:"Tropical", price:25}, {name:"Berry", price:25}]},
{ name:"Soda Italiana", price:20, category:"Bebidas Frías", variants:[{name:"Manzana", price:20}, {name:"Mango", price:20}, {name:"Piña", price:20}, {name:"Arandano", price:20}]},
{ name:"Refresco natural", price:10, category:"Bebidas Frías", variants:[{name:"12 onz", price:10}, {name:"16 onz", price:15}]},
{ name:"Gaseosas", price:12, category:"Bebidas Frías", variants:[{name:"Coca Cola", price:12}, {name:"Sprite", price:12}, {name:"Fanta", price:12}, {name:"Uva", price:12}, {name:"Fresa", price:12}]},
{ name:"Agua pura", price:10, category:"Bebidas Frías"},

/* ===== TÉ ===== */
{ name:"Té de Manzanilla", price:15, category:"Té"},
{ name:"Té de Manzana Canela", price:15, category:"Té"},
{ name:"Té Verde", price:15, category:"Té"},
{ name:"Té de Frutos Rojos", price:15, category:"Té"},

/* ===== CERVEZA ===== */
{ name:"Cerveza Gallo", price:20, category:"Cerveza"},
{ name:"Cerveza Dorada Draft", price:20, category:"Cerveza"},
{ name:"Cerveza Corona", price:20, category:"Cerveza"},
{ name:"Cerveza Cabro", price:25, category:"Cerveza"},
{ name:"Cerveza Monte Carlo", price:25, category:"Cerveza"},
{ name:"Cerveza Heineken", price:25, category:"Cerveza"},
{ name:"Cerveza Stella Artois", price:25, category:"Cerveza"},

/* ===== VINO ===== */
{ name:"Copa de vino tinto (Merlot, Cabernet)", price:35, category:"Vino"},
{ name:"Copa de Vino Blanco (Pionero chardonnay)", price:35, category:"Vino"},
{ name:"Vino tinto A feeling for (Merlot, carménere y cabernet)", price:90, category:"Vino"},
{ name:"Vino Cavit tinto", price:170, category:"Vino"},
{ name:"Vino Roscato smoothie", price:170, category:"Vino"},
{ name:"Vino Roscato dark", price:170, category:"Vino"},
{ name:"Vino Festivo", price:120, category:"Vino"},
{ name:"Vino Roscato", price:170, category:"Vino"},
{ name:"Vino Gato Negro Sweet Red", price:120, category:"Vino"},
{ name:"Vino Sandara sparklin", price:150, category:"Vino"},
{ name:"Vino Sandara spritz", price:150, category:"Vino"},
{ name:"Vino Sandara mojito", price:150, category:"Vino"},
{ name:"Vino blanco sauvigno A.F.F.", price:90, category:"Vino"},
{ name:"Vino André", price:120, category:"Vino"},
{ name:"Vino Cavit Moscato", price:170, category:"Vino"},
{ name:"Vino Fili moscato", price:170, category:"Vino"},
{ name:"Vino Gato Negro Sweet White", price:120, category:"Vino"},
{ name:"Vino André Rosé", price:120, category:"Vino"},
{ name:"Vino Novecientos", price:190, category:"Vino"},
{ name:"Vino Roscato Rosado", price:170, category:"Vino"},
{ name:"Vino Gato Negro Sweet Rosé", price:120, category:"Vino"},

/* ===== TRAGOS Y COCTELES ===== */
{ name:"Trago Whisky Johnnie Walker Red", price:35, category:"Tragos"},
{ name:"Trago Whisky Old Parr Silver", price:45, category:"Tragos"},
{ name:"Trago Whisky Chivas", price:45, category:"Tragos"},
{ name:"Trago Whisky Buchanans", price:50, category:"Tragos"},
{ name:"Trago RON Botran 18", price:40, category:"Tragos"},
{ name:"Trago RON Zacapa", price:50, category:"Tragos"},
{ name:"Trago TEQUILA Jimador blanco", price:30, category:"Tragos"},
{ name:"Trago TEQUILA 1,800 añejo", price:45, category:"Tragos"},
{ name:"Cimarrona", price:35, category:"Cocteles"},
{ name:"Michelada (Gallo, corona, dorada draft, modelo)", price:35, category:"Cocteles"},
{ name:"Sex on the beach", price:35, category:"Cocteles"},
{ name:"Tequila Sunrise", price:35, category:"Cocteles"},
{ name:"Tragos Vodka", price:35, category:"Cocteles", variants:[{name:"Naranja", price:35}, {name:"Arándanos", price:35}]},
{ name:"Daiquiri", price:35, category:"Cocteles", variants:[{name:"Limón", price:35}, {name:"Fresa", price:35}]},
{ name:"Blue Kawal", price:35, category:"Cocteles"},
{ name:"Cucaracha flameada", price:35, category:"Cocteles"},
{ name:"Piña Colada", price:35, category:"Cocteles"},
{ name:"Sangría", price:35, category:"Cocteles"},
{ name:"Michelada premium", price:35, category:"Cocteles", notes:"Heineken, monte carlo, cabro, stella"},
{ name:"Blody Mary", price:35, category:"Cocteles"},
{ name:"Gin tónic xibol nacional", price:45, category:"Cocteles"},
{ name:"The Isiander mecktail", price:35, category:"Cocteles"},
{ name:"Paloma", price:35, category:"Cocteles"},
{ name:"Tom Collins", price:35, category:"Cocteles"},
{ name:"Acuarela", price:35, category:"Cocteles"},
{ name:"Mojito cubano", price:35, category:"Cocteles"},
{ name:"Mojito morado", price:35, category:"Cocteles"},
{ name:"Cuba libre", price:35, category:"Cocteles"},
{ name:"Margarita arandanos", price:35, category:"Cocteles"},
{ name:"Margarita clásica", price:35, category:"Cocteles", variants:[{name:"Clásica", price:35}, {name:"Frozen", price:35}]},
{ name:"Margarita fresa", price:35, category:"Cocteles", variants:[{name:"Fresa Frozen", price:35}]},
{ name:"Cosmopolitan", price:35, category:"Cocteles"},
{ name:"Bandera de Colombia", price:35, category:"Cocteles"},
{ name:"Rio de Janeiro", price:35, category:"Cocteles"},
{ name:"Margachela", price:40, category:"Cocteles"},
{ name:"Expreso Martini", price:45, category:"Cocteles"},
{ name:"Kalhúa", price:45, category:"Cocteles"},
{ name:"Baileys’", price:45, category:"Cocteles"},
{ name:"Jäger", price:45, category:"Cocteles"},
{ name:"Jäger Bomb", price:50, category:"Cocteles"},
{ name:"Polvo de media noche", price:50, category:"Cocteles"},
{ name:"Long islond tea", price:50, category:"Cocteles"},
{ name:"Whisky Sour", price:50, category:"Cocteles"},
{ name:"Tarro las Pérgolas", price:50, category:"Cocteles"},

/* ===== BOTELLAS Y MEDIAS ===== */
{ name:"Botella Buchannas", price:750, category:"Botellas"},
{ name:"Botella Black Label", price:750, category:"Botellas"},
{ name:"Botella Ron Zacapa", price:700, category:"Botellas"},
{ name:"Botella Old Parr", price:700, category:"Botellas"},
{ name:"Botella Tequila Tierra Noble", price:600, category:"Botellas"},
{ name:"Botella Tequila Bendito", price:500, category:"Botellas"},
{ name:"Botella Red Label", price:450, category:"Botellas"},
{ name:"Botella XL", price:300, category:"Botellas"},
{ name:"Media Buchannas", price:450, category:"Botellas"},
{ name:"Media Black Label", price:450, category:"Botellas"},
{ name:"Media Ron Zacapa", price:400, category:"Botellas"},
{ name:"Media Old Parr", price:400, category:"Botellas"},
{ name:"Media Red Label", price:250, category:"Botellas"},

];

/* ================= LOGICA ================= */
let currentOrder = JSON.parse(localStorage.getItem('restaurant_order')) || [];
let currentSelectedItem=null;

// Update initial display
document.addEventListener('DOMContentLoaded', () => {
    updateOrderDisplay();
});

const searchInput=document.getElementById("menuSearch");
const searchResults=document.getElementById("searchResults");
const modal=document.getElementById("specificationsModal");
const grillOptions=document.getElementById("grillOptions");
const orderList=document.getElementById("orderList");
const orderTotal=document.getElementById("orderTotal");

searchInput.addEventListener("input",(e)=>{

const term=e.target.value.toLowerCase();

if(term.length<2){
searchResults.innerHTML="";
return;
}

const filtered=menu.filter(item=>
item.name.toLowerCase().includes(term)||
item.category.toLowerCase().includes(term)
);

searchResults.innerHTML=filtered.map(item=>`
<div class="result-item"
onclick='selectItem(${JSON.stringify(item)})'>
<span>${item.name}</span>
<span>Q${item.price.toFixed(2)}</span>
</div>
`).join("");

});

function selectItem(item){

currentSelectedItem=item;

document.getElementById("modalTitle").innerText=item.name;
document.getElementById("orderNotes").value = ""; // Always clear notes when opening

const variantsContainer = document.getElementById("variantsContainer") || createVariantsContainer();
if (item.variants) {
    variantsContainer.innerHTML = '<label>Selecciona una opción:</label>' + 
        item.variants.map((v, i) => `
            <div class="variant-option">
                <input type="radio" name="variant" id="variant${i}" value="${i}" ${i===0?'checked':''}>
                <label for="variant${i}">${v.name} - Q${v.price.toFixed(2)}</label>
            </div>
        `).join("");
    variantsContainer.style.display = "block";
} else {
    variantsContainer.style.display = "none";
}

grillOptions.style.display=item.isGrill?"block":"none";

const cenaOptions = document.getElementById("cenaOptions") || createCenaOptions();
cenaOptions.style.display = item.isCena ? "block" : "none";

modal.style.display="block";
searchResults.innerHTML="";
searchInput.value="";

}

function createCenaOptions() {
    const div = document.createElement("div");
    div.id = "cenaOptions";
    div.className = "option-group";
    div.innerHTML = `
        <div class="option-group">
            <label>Huevos:</label>
            <select id="cenaEggs">
                <option value="Al gusto">Al gusto</option>
                <option value="Estrellados">Estrellados</option>
                <option value="Revueltos">Revueltos</option>
                <option value="Omelette">Omelette</option>
            </select>
        </div>
        <div class="option-group">
            <label>Embutido:</label>
            <select id="cenaSausage">
                <option value="Chorizo">Chorizo</option>
                <option value="Longaniza">Longaniza</option>
                <option value="Mixto">Mixto</option>
            </select>
        </div>
        <div class="option-group">
            <label>Pan o Tortilla:</label>
            <select id="cenaBread">
                <option value="Pan">Pan</option>
                <option value="Tortilla">Tortilla</option>
            </select>
        </div>
    `;
    grillOptions.parentNode.insertBefore(div, grillOptions.nextSibling);
    return div;
}

function createVariantsContainer() {
    const div = document.createElement("div");
    div.id = "variantsContainer";
    div.className = "option-group";
    grillOptions.parentNode.insertBefore(div, grillOptions);
    return div;
}

document.getElementById("cancelBtn").onclick=()=>{
    modal.style.display="none";
};

document.getElementById("addOrderBtn").onclick=()=>{

const notes=document.getElementById("orderNotes").value;
let specs={};
let finalItem = {...currentSelectedItem};

if (currentSelectedItem.variants) {
    const selectedVariantIndex = document.querySelector('input[name="variant"]:checked').value;
    const variant = currentSelectedItem.variants[selectedVariantIndex];
    finalItem.name = `${currentSelectedItem.name} (${variant.name})`;
    finalItem.price = variant.price;
}

if(currentSelectedItem.isGrill){

const selectedSides=Array.from(
document.querySelectorAll('input[name="side"]:checked')
).map(cb=>cb.value);

const requiredSides=currentSelectedItem.sidesCount||2;

if(selectedSides.length!==requiredSides){
alert(`Por favor selecciona exactamente ${requiredSides} acompañamientos.`);
return;
}

specs={
doneness:document.getElementById("meatDoneness").value,
sides:selectedSides,
breadOrTortilla:document.getElementById("breadOrTortilla").value
};

}

if(currentSelectedItem.isCena){
    specs={
        eggs:document.getElementById("cenaEggs").value,
        sausage:document.getElementById("cenaSausage").value,
        bread:document.getElementById("cenaBread").value
    };
}

currentOrder.push({
...finalItem,
notes,
specs
});

updateOrderDisplay();
modal.style.display="none";

};

function updateOrderDisplay(){

localStorage.setItem('restaurant_order', JSON.stringify(currentOrder));

orderList.innerHTML=currentOrder.map((item,index)=>`
<li>
<div class="order-item-header">
<div class="order-item-name">${item.name}</div>
<div class="order-item-price-remove">
    <span>Q${item.price.toFixed(2)}</span>
    <button onclick="removeItem(${index})" class="btn-remove">X</button>
</div>
</div>

${item.isGrill?`
<div class="order-item-details">
Término: ${item.specs.doneness}<br>
Acompañamientos: ${item.specs.sides.join(", ")}<br>
Base: ${item.specs.breadOrTortilla}
</div>`:""}

${item.isCena?`
<div class="order-item-details">
Huevos: ${item.specs.eggs}<br>
Embutido: ${item.specs.sausage}<br>
Base: ${item.specs.bread}
</div>`:""}

${item.notes?`<div class="order-item-notes">Nota: ${item.notes}</div>`:""}

</li>
`).join("");

const total=currentOrder.reduce((sum,item)=>sum+item.price,0);
orderTotal.innerText=total.toFixed(2);

}

window.removeItem=(index)=>{
    currentOrder.splice(index,1);
    updateOrderDisplay();
};

document.getElementById("shareOrderBtn").onclick = () => {
    if (currentOrder.length === 0) {
        alert("La orden está vacía.");
        return;
    }

    let text = "*Resumen de la Orden*\n\n";
    currentOrder.forEach((item, i) => {
        text += `${i + 1}. *${item.name}* - Q${item.price.toFixed(2)}\n`;
        if (item.isGrill && item.specs) {
            text += `   - Término: ${item.specs.doneness}\n`;
            text += `   - Acompañamientos: ${item.specs.sides.join(", ")}\n`;
            text += `   - Base: ${item.specs.breadOrTortilla}\n`;
        }
        if (item.isCena && item.specs) {
            text += `   - Huevos: ${item.specs.eggs}\n`;
            text += `   - Embutido: ${item.specs.sausage}\n`;
            text += `   - Base: ${item.specs.bread}\n`;
        }
        if (item.notes) text += `   - Nota: ${item.notes}\n`;
        text += "\n";
    });

    const total = currentOrder.reduce((sum, item) => sum + item.price, 0);
    text += `*Total: Q${total.toFixed(2)}*`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
};

window.onclick=(event)=>{
if(event.target==modal){
modal.style.display="none";
}
};