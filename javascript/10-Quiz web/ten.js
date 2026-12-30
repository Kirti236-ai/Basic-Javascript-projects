const form = document.querySelector('form');
const answer = {
    q1 : "New Delhi",
    q2 : "Mars",
    q3 : "Hyper Text Markup Language",
    q4 : "Pacific Ocean",
    q5 : "7"
}

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const data = new FormData(form);
    let finalScore = 0;

    for(let [name,value] of data.entries()){
        if(answer[name]==value){
            finalScore++;
        }
    }

    document.getElementById('result').textContent = `Your final score is ${finalScore}`

    form.reset();
})