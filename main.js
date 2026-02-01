onload = () =>{
    document.body.classList.remove("container");
};
// ===== CONTADOR DE TIEMPO JUNTOS =====
function mostrarContador() {
  // Fecha de inicio: 1 de Agosto 2025
  var inicio = new Date("2025-08-01T00:00:00");
  
  function actualizar() {
    var ahora = new Date();
    var diff = ahora - inicio;
    
    var años = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    var meses = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    var dias = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    var horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var segundos = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById("años").textContent = String(años).padStart(2, '0');
    document.getElementById("meses").textContent = String(meses).padStart(2, '0');
    document.getElementById("dias").textContent = String(dias).padStart(2, '0');
    document.getElementById("horas").textContent = String(horas).padStart(2, '0');
    document.getElementById("minutos").textContent = String(minutos).padStart(2, '0');
    document.getElementById("segundos").textContent = String(segundos).padStart(2, '0');
  }
  
  actualizar();
  setInterval(actualizar, 1000);
}