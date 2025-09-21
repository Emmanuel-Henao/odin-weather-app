const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '9cb882c71fmsh5b8936444a40cc5p15d440jsne0b21fa8825e',
		'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
	}
};

let textTemperatura= document.getElementById('textTemperatura');
let temp= document.getElementById('temp');
let imagen= document.getElementById('imagen');
let pais="boyaca";
let temperaturaPais;



function elegirPais(){
	let elemenSelect= document.getElementById('elemenSelect');
	if(elemenSelect.options[elemenSelect.selectedIndex].value != "..."){
		pais= elemenSelect.options[elemenSelect.selectedIndex].value;
	    textTemperatura.textContent="procesando...";
	    imagen.style.display='none';
	    temp.textContent="0 °C";
	}
	
setTimeout(() => {
	fetch(`https://weatherapi-com.p.rapidapi.com/current.json?q=${pais}`,options)
    .then(res => res.json())
    .then((salida) => {
	temperaturaPais= `En ${pais} hay un temperatura de ${salida.current.temp_c} °C`;
	textTemperatura.textContent= temperaturaPais;
	temp.textContent= `${salida.current.temp_c}°C`;
	imagen.style.display="block";

	if(salida.current.temp_c <= 14){
		imagen.src="img/frio.png";
	}else if(salida.current.temp_c <= 24){
		imagen.src="img/templado.png";
	} else if(salida.current.temp_c > 24){
		imagen.src="img/calor.jpg";
	}
})
},2000)
}


