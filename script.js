// ==========================================================
// LUMEN
// Proyecto 02 · Eli
// Script principal
// ==========================================================

// ==========================================================
// ESCENAS
// ==========================================================

const scenes = document.querySelectorAll(".scene");

// ==========================================================
// BOTONES
// ==========================================================

const startButton = document.getElementById("startButton");

const openStarButton = document.getElementById("openStarButton");

const continueButton = document.getElementById("continueButton");

const continueReflectionButton = document.getElementById("continueReflectionButton");

const continueVerseButton = document.getElementById("continueVerseButton");

const nextParagraphButton = document.getElementById("nextParagraphButton");

const lastButton = document.getElementById("lastButton");

// ==========================================================
// ELEMENTOS
// ==========================================================

const messageContainer = document.getElementById("messageContainer");

const lastMessage = document.getElementById("lastMessage");

const endingText = document.getElementById("endingText");

const signature = document.getElementById("signature");

// ==========================================================
// CAMBIO DE ESCENAS
// ==========================================================

function showScene(id){

    scenes.forEach(scene=>{

        scene.classList.remove("active");

    });

    const target = document.getElementById(id);

    if(target){

        target.classList.add("active");

    }

}

// ==========================================================
// NAVEGACIÓN
// ==========================================================

startButton.onclick=()=>{

    showScene("star");

};

openStarButton.onclick=()=>{

    showScene("welcome");

};

continueButton.onclick=()=>{

    showScene("challenge");

};

continueReflectionButton.onclick=()=>{

    showScene("verse");

};

continueVerseButton.onclick=()=>{

    showScene("message");

    startLetter();

};

lastButton.onclick=()=>{

    showScene("ending");

    startEnding();

};
// ==========================================================
// DESAFÍO
// ==========================================================

const challengeResult = document.getElementById("challengeResult");

const correctAnswer = document.getElementById("correct");

const wrongAnswers = document.querySelectorAll(".wrong");

wrongAnswers.forEach(button=>{

    button.onclick=()=>{

        challengeResult.textContent="⭐ Esa no es la respuesta correcta. Intentá nuevamente.";

        challengeResult.className="incorrect";

    };

});

correctAnswer.onclick=()=>{

    challengeResult.textContent="✨ Exactamente. El amor de Dios es la luz que más puede transformar una vida.";

    challengeResult.className="correct";

    setTimeout(()=>{

        showScene("reflection");

    },2200);

};

// ==========================================================
// CARTA
// ==========================================================

const paragraphs = [

`Hola, Eli. 💜`,

`Quería hacerte este pequeño regalo porque hay personas que tienen una forma muy especial de hacer que los días sean mejores, y creo sinceramente que vos sos una de ellas.`,

`Siempre me llamó la atención la facilidad que tenés para hacer reír a los demás. Hay personas con las que uno pasa un buen momento, pero con vos pareciera que la alegría aparece casi sin esfuerzo.`,

`Tal vez no siempre seas consciente de eso, pero muchas veces una charla, una risa o simplemente tu forma de ser puede cambiarle el día a alguien.`,

`Creo que Dios también usa esos pequeños detalles. A veces pensamos que solo se puede servir haciendo cosas enormes, cuando una palabra de ánimo o una sonrisa sincera también pueden reflejar Su amor.`,

`Por eso deseo que nunca pierdas esa alegría tan característica. Es un regalo muy valioso, no solo para vos, sino también para todas las personas que tienen la oportunidad de compartir tiempo con vos.`,

`Seguí creciendo en la fe, confiando en Dios incluso en los días difíciles. La verdadera alegría no depende de que todo salga bien, sino de saber que Él siempre camina a nuestro lado.`,

`Gracias por ser como sos y por transmitir esa buena onda que hace que cualquier momento sea un poco más especial.`,

`Espero que este pequeño detalle te recuerde cuánto te aprecia la gente que te rodea y, sobre todo, cuánto te ama Dios. 💜`

];

let currentParagraph = 0;

function startLetter(){

    messageContainer.innerHTML="";

    lastMessage.style.display="none";

    lastButton.style.display="none";

    nextParagraphButton.style.display="inline-block";

    currentParagraph=0;

    showParagraph();

}

function showParagraph(){

    if(currentParagraph>=paragraphs.length){

        nextParagraphButton.style.display="none";

        lastMessage.style.display="block";

        lastButton.style.display="inline-block";

        return;

    }

    const p=document.createElement("p");

    p.textContent=paragraphs[currentParagraph];

    p.style.opacity="0";

    p.style.transform="translateY(20px)";

    p.style.transition=".7s";

    messageContainer.appendChild(p);

    setTimeout(()=>{

        p.style.opacity="1";

        p.style.transform="translateY(0)";

    },100);

    currentParagraph++;

}

nextParagraphButton.onclick=()=>{

    showParagraph();

};
// ==========================================================
// DESPEDIDA
// ==========================================================

function startEnding(){

    endingText.style.opacity="0";

    signature.style.opacity="0";

    endingText.style.transform="translateY(20px)";

    signature.style.transform="translateY(20px)";

    setTimeout(()=>{

        endingText.style.transition=".8s";

        endingText.style.opacity="1";

        endingText.style.transform="translateY(0)";

    },200);

    setTimeout(()=>{

        signature.style.transition=".8s";

        signature.style.opacity="1";

        signature.style.transform="translateY(0)";

    },1000);

}