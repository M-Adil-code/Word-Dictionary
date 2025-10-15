let inputbox=document.querySelector('.searchcontainer')
let word;
let returndata;

let input=inputbox.querySelector('input')



input.addEventListener('keypress',(e)=>{
	
	inputbox.querySelector('span').style.visibility='visible';
	if(e.key==='Enter'&& e.target.value){
		
		word=input.value;
		 console.log('word is',word);
		
		inputbox.querySelector('span').style.visibility='hidden';
		fetchapi(word)
		input.value='';
	}
	
})
inputbox.querySelector('span').addEventListener('click',()=>{
	input.value='';
	inputbox.querySelector('span').style.visibility='hidden';

})
let fetchapi=((word)=>{
	let url=`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
	console.log(word,url)
	inputbox.nextElementSibling.innerHTML=`Searching the meaning of <span class='highlight'>${word}</span>`
	fetch(url).then(res => res.json()).then( response => showresult(response))
})

let showresult=( response =>{
	console.log(response)
	if (response.title) {
		alert('Cannot find result.')
	}
	else{
		returndata=response
		let secndstep=document.querySelector('.secndstep')
		secndstep.classList.add('secndstep-active')
	 	secndstep.querySelector('.meaning').innerHTML=response[0].meanings[0].definitions[0].definition
	 	secndstep.querySelector('.examples').innerHTML=response[0].meanings[0].definitions[0].examples
	}
	


})
