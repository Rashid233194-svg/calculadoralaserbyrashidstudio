let ultimo = "";

function $(id){
  return document.getElementById(id);
}

function toggle(id){
  $(id).classList.toggle("activo");
}

function actualizarGrabado(){
  let v = Number($("grabado").value);
  let t = v <= 14 ? "Simple" : v <= 16 ? "Medio" : "Complejo";
  $("grabadoTxt").innerHTML = `${t} (${v}%)`;
}

function calcular(){

  let material = Number($("precioMaterial").value);
  let ap = Number($("anchoPlaca").value);
  let alp = Number($("altoPlaca").value);
  let api = Number($("anchoPieza").value);
  let alpi = Number($("altoPieza").value);

  let tiempo = Number($("tiempo").value);
  let minuto = Number($("minuto").value);
  let ganancia = Number($("ganancia").value);

  let resultado = $("resultado");

  if(!material || !ap || !alp || !api || !alpi || !tiempo || !minuto || !ganancia){
    resultado.innerHTML = "⚠️ Completa todos los campos";
    return;
  }

  let piezas = Math.floor(ap / api) * Math.floor(alp / alpi);

  let extras =
    Number($("pinturaInput").value) +
    Number($("vinilInput").value) +
    Number($("embalajeInput").value) +
    Number($("envioInput").value) +
    (Number($("extraManual").value) || 0);

  if($("grabadoBox").classList.contains("activo")){
    extras += (api * alpi) * (Number($("grabado").value) / 100);
  }

  if($("luzBox").classList.contains("activo")){
    let watts = Number($("watts").value);
    let kwh = Number($("kwh").value) || 2.5;

    extras += ((watts * (tiempo / 60)) / 1000) * kwh;
  }

  let costo = material + extras + (tiempo * minuto);
  let precio = costo + (costo * (ganancia / 100));
  let pieza = precio / piezas;

  let texto = `
📦 Piezas: ${piezas}
💸 Costo: $${costo.toFixed(2)}
💰 Precio: $${precio.toFixed(2)}
🧩 Por pieza: $${pieza.toFixed(2)}
`;

  resultado.innerHTML = texto.replace(/\n/g,"<br>");
  ultimo = texto;
}

function enviar(){

  if(!ultimo){
    alert("Primero calcula");
    return;
  }

  let msg = `📌 Cotización CutCalc

${ultimo}`;

  window.open("https://wa.me/5212282150481?text=" + encodeURIComponent(msg));
}