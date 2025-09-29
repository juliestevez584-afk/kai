function clasificarNumero() {
    let valor = parseInt(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (valor < 100) {
        resultado.textContent = "Antes de los rangos";
        resultado.className = "antes";
    } else if (valor >= 100 && valor <= 300) {
        resultado.textContent = "Primer rango (100–300)";
        resultado.className = "primer-rango";
    } else if (valor > 300 && valor < 500) {
        resultado.textContent = "Entre los rangos (no válido)";
        resultado.className = "entre";
    } else if (valor >= 500 && valor <= 800) {
        resultado.textContent = "Segundo rango (500–800)";
        resultado.className = "segundo-rango";
    } else if (valor > 800) {
        resultado.textContent = "Supera los rangos";
        resultado.className = "supera";
    } else {
        resultado.textContent = "Valor no reconocido";
        resultado.className = "";
    }
}
