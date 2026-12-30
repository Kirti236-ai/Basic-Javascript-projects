setInterval(() =>{
const result=document.getElementById('result');
const current= Date.now();
const birthday= new Date(2027, 6, 21).getTime();

let timer = birthday - current;

const days = Math.floor(timer/ (1000 * 60 * 60 * 24));
timer = timer % (1000 * 60 * 60 * 24);
const hours = (timer % (1000 * 60 * 60 ));
timer = timer % (1000 * 60 * 60 );
const minutes = (timer % (1000 * 60 ));
timer = timer % (1000 * 60 );
const seconds = (timer % (1000 ));
timer = timer % (1000);
result.textContent = `${days}:days ${hours}:hours ${minutes}:minutes ${seconds}:seconds`
},1000);