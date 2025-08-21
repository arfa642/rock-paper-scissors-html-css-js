document.querySelector('.mainbtn1').addEventListener('click', () => rps('Rock'));
document.querySelector('.mainbtn2').addEventListener('click', () => rps('Paper'));
document.querySelector('.mainbtn3').addEventListener('click', () => rps('Scissors'));
document.querySelector('.apb').addEventListener('click', () => autoplay());

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        rps('Rock');
    }
    else if (event.key === 'p') {
        rps('Paper');
    }
    else if (event.key === 's') {
        rps('Scissors');
    }
    else if (event.key === 'a') {
        autoplay();
    }
})

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace') {
        clearInterval(intervalid);
        playing = false;
        document.querySelector('.confirm').innerHTML =
            `<div class="rsd"; ><p class="rst">Do you want to reset score?</p>
        <button class="yesbtn" >Yes</button>  
        <button class="nobtn">No</button></div> 
         <img src="gr.jpg" class="bgi" alt=""> `;

        document.querySelector('.yesbtn').addEventListener('click', () => {
            Resetbutton();
            document.querySelector('.confirm').innerHTML = '';
            const btn = document.querySelector('.apb');
            btn.innerHTML = 'Auto Play';
        });
        document.querySelector('.nobtn').addEventListener('click', () => {
            document.querySelector('.confirm').innerHTML = '';
            const btn = document.querySelector('.apb');
            btn.innerHTML = 'Auto Play';

        });
    }
})
document.querySelector('.resetbtn').addEventListener('click', () => {
    clearInterval(intervalid);
    playing = false;
    document.querySelector('.confirm').innerHTML =
        `<div class="rsd"; ><p class="rst">Do you want to reset score?</p>
        <button class="yesbtn" >Yes</button>  
        <button class="nobtn">No</button></div> 
         <img src="gr.jpg" class="bgi" alt=""> `;

    document.querySelector('.yesbtn').addEventListener('click', () => {
        Resetbutton();
         document.querySelector('.confirm').innerHTML = '';
        const btn = document.querySelector('.apb');
            btn.innerHTML = 'Auto Play';
       
    });
    document.querySelector('.nobtn').addEventListener('click', () => {
        document.querySelector('.confirm').innerHTML = '';
            const btn = document.querySelector('.apb');
            btn.innerHTML = 'Auto Play';
    })
});




const score = JSON.parse(localStorage.getItem('score')) || {
    win: 0,
    lose: 0,
    tie: 0
};

function Resetbutton() {
    score.win = 0;
    score.lose = 0;
    score.tie = 0;
    localStorage.removeItem('score');
    updatescore();
}


function selections(yourselection, computerg) {
    document.querySelector('.choices').innerHTML =
        `you <img class="mainbtni" src="${yourselection}.png"> <img class="mainbtni" src="${computerg}.png">Computer`
}
function updatescore() {
    document.querySelector('.scoreBoard').innerHTML =
        `Wins = ${score.win}, Ties = ${score.tie}, Losses = ${score.lose}.`;
}
updatescore();

function resultfunction(result) {
    document.querySelector('.result').innerHTML =
        `You ${result}`;
}
let playing = false;
let intervalid;
function autoplay() {
    const btn = document.querySelector('.apb');
    if (!playing) {
        intervalid = setInterval(() => {
            let yourselection = pickcomputermove();
            rps(yourselection)
        }, 800)
        playing = true;
        btn.innerHTML = 'Stop'
    }
    else {
        clearInterval(intervalid);
        playing = false;
        btn.innerHTML = 'Auto Play'
    }
}


function pickcomputermove() {
    let randomnumber = Math.random();
    if (randomnumber < 0.33) {
        return 'Rock';
    } else if (randomnumber < 0.66) {
        return 'Paper';
    } else {
        return 'Scissors';
    }
}
function rps(yourselection) {
    let computerg = pickcomputermove();
    let result = '';

    if (yourselection === computerg) {
        result = 'tie';
        score.tie++;
        resultfunction(result);
    } else if (
        (yourselection === 'Rock' && computerg === 'Scissors') ||
        (yourselection === 'Paper' && computerg === 'Rock') ||
        (yourselection === 'Scissors' && computerg === 'Paper')
    ) {
        result = 'win';
        score.win++;
        resultfunction(result);
    } else {
        result = 'lose';
        score.lose++;
        resultfunction(result);
    }

    localStorage.setItem('score', JSON.stringify(score));

    if (computerg === 'Rock') {
        selections(yourselection, 'Rock');
    }
    else if (computerg === 'Paper') {
        selections(yourselection, 'Paper');
    }
    else {
        selections(yourselection, 'Scissors');
    }

    updatescore();


}


