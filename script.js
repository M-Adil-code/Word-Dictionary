let inputbox=document.querySelector('input')
let word;

inputbox.addEventListener('keypress',(e)=>{
	if(e.key==='Enter'){
		word=inputbox.value;
		console.log('word is',word)
		inputbox.value=''
	}
	
})