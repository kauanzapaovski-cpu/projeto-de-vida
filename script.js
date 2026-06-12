function converter() {
    const valor = Number(document.getElementById("valor").value);
    const de = document.getElementById("de").value;
    const para = document.getElementById("para").value;
    const resultado = document.getElementById("resultado");
  
    if (isNaN(valor) || valor <= 0) {
      resultado.textContent = "Digite um valor válido!";
      return;
    }
  
    // Converter tudo para segundos primeiro
    let emSegundos;
  
    switch (de) {
      case "segundos":
        emSegundos = valor;
        break;
      case "minutos":
        emSegundos = valor * 60;
        break;
      case "horas":
        emSegundos = valor * 3600;
        break;
      case "dias":
        emSegundos = valor * 86400;
        break;
    }
  
    // Converter de segundos para unidade final
    let convertido;
  
    switch (para) {
      case "segundos":
        convertido = emSegundos;
        break;
      case "minutos":
        convertido = emSegundos / 60;
        break;
      case "horas":
        convertido = emSegundos / 3600;
        break;
      case "dias":
        convertido = emSegundos / 86400;
        break;
    }
  
    resultado.textContent = `${valor} ${de} = ${convertido.toFixed(4)} ${para}`;
  }