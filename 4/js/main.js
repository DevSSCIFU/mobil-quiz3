let tiempoRef = Date.now()
let cronometrar = true
let acumulado = 0
const element = document.getElementById("miElement")
const optionsA = document.getElementById("optionsA")
const options1 = document.getElementById("options1")
const optionsB = document.getElementById("optionsB")
const options2 = document.getElementById("options2")
const optionsC = document.getElementById("optionsC")
const options3 = document.getElementById("options3")
const audio1 = document.getElementById('sound')
const btn_audio1 = document.getElementById('c_back1')
const btn_audio2 = document.getElementById('c_back2')
const btn_audio3 = document.getElementById('c_back3')
const clickSound1 = document.getElementById('sound1')
const clickSound2 = document.getElementById('sound2')
const clickSound3 = document.getElementById('sound3')

function inicio(){
	options1.classList.remove("img_option2")
	optionsA.style.display= "none"
	options1.classList.add("item_c1")
	options2.classList.remove("img_option2")
	optionsB.style.display="none"
	options2.classList.add("item_c2")
	options3.classList.remove("img_option2")
	optionsC.style.display="none"
	options3.classList.add("item_c3")
	options1.style.cursor= "default"
	options2.style.cursor= "default"
	options3.style.cursor= "default"
	cronometrar = false
	element.classList.remove("boton2")
    element.classList.add("boton")
}

function p1(){
	clickSound1.play();
}

function p2(){
	clickSound2.play();
}

function p3(){
	clickSound3.play();
}

const audio = new Audio('audio/btn_bad_item.mp3');
// Esperar a que el audio esté completamente cargado
audio.addEventListener('canplaythrough', () => {
	
  
	// Detener el audio después de 30 segundos (30000 milisegundos)
	setTimeout(() => {
		audio.pause();
	  audio.currentTime = 0;  // Reiniciar el audio al principio
	  audio.play();}, 30000);
  });
  
/* ==== pausar / detener / reiniciar ====
function iniciar(){
	cronometrar = true
}

function pausar(){
	cronometrar = false
}

function reiniciar(){
	acumulado = 0
}
*/

setInterval(() =>{
	let tiempo = document.getElementById("tiempo")
	if (cronometrar) {
		acumulado -= Date.now() - tiempoRef
	}
	tiempoRef = Date.now()
	tiempo.innerHTML = formatearMS(acumulado)
}, 1000/60);

function formatearMS(tiempo_ms){
	let MS = tiempo_ms % 1000
	let S = Math.floor(((tiempo_ms - MS) / 1000) % 60)+30
	let M = Math.floor((S / 60) % 60)
	let H = Math.floor((M / 60))
	Number.prototype.ceros = function(n){
		return (this+"").padStart(n,0)
	}
	if(S === 0){
		cronometrar=false;
		optionsA.style.display= "none"
		options1.classList.remove("img_option2")
		optionsB.style.display= "none"
		options2.classList.remove("img_option2")
		optionsC.style.display= "none"
		options3.classList.remove("img_option2")
		options1.classList.add("item_c1")	
		options2.classList.add("item_c2")
		options3.classList.add("item_c3")
		S=30;
		element.classList.remove("boton2")
    	element.classList.add("boton")
	}
	return H.ceros(2) + ":" + M.ceros(2) + ":" + S.ceros(2)
}

element.addEventListener('click', function(){
	audio1.play();

	audio1.onended = function() {
        window.location.href = '../5/index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});