// ==========================================================
// LUMEN - ELI
// Script principal
// ==========================================================

// =========================
// ESCENAS
// =========================

const scenes = document.querySelectorAll(".scene");

// =========================
// BOTONES
// =========================

const startButton = document.getElementById("startButton");
const openBookButton = document.getElementById("openBookButton");
const continueReflection = document.getElementById("continueReflection");
const continueVerse = document.getElementById("continueVerse");

openBookButton.onclick = () => {

    alert("La siguiente escena llegará en el próximo paso 😄");

};

// =========================
// CAMBIAR ESCENA
// =========================

function showScene(id){

    scenes.forEach(scene=>{

        scene.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");

}

// =========================
// EVENTOS
// =========================

startButton.onclick=()=>{

    showScene("closedBook");

};

openBookButton.onclick = ()=>{

    showScene("openBook");

};
const continueButton = document.getElementById("continueButton");

continueButton.onclick = ()=>{

    showScene("quiz");

};
continueReflection.onclick=()=>{

    showScene("verse");

};
// ==========================================================
// ACERTIJO
// ==========================================================

const quizResult = document.getElementById("quizResult");

const wrongAnswers = document.querySelectorAll(".wrong");

const correctAnswer = document.getElementById("correct");

wrongAnswers.forEach(button=>{

    button.onclick=()=>{

        quizResult.className="incorrect";

        quizResult.textContent="❌ Mmm... no era esa. Probá otra vez.";

    };

});

correctAnswer.onclick=()=>{

    quizResult.className="correct";

    quizResult.textContent="💜 ¡Exacto! Tu alegría hace que cualquier lugar se sienta un poquito mejor.";

    setTimeout(()=>{

       showScene("reflection");

    },2500);

};
continueVerse.onclick = ()=>{

    showScene("message");

    startLetter();

};
// ==========================================================
// CARTA
// ==========================================================

const messageContainer = document.getElementById("messageContainer");
const nextParagraph = document.getElementById("nextParagraph");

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

    currentParagraph = 0;

    messageContainer.innerHTML = "";

    nextParagraph.style.display = "inline-block";

    showNextParagraph();

}

function showNextParagraph(){

    if(currentParagraph >= paragraphs.length){

        nextParagraph.textContent = "Una última cosa...";

        nextParagraph.onclick = ()=>{

            showScene("ending");

        };

        return;

    }

    const p = document.createElement("p");

    p.textContent = paragraphs[currentParagraph];

    p.style.opacity = "0";

    p.style.transform = "translateY(15px)";

    p.style.transition = ".5s";

    messageContainer.appendChild(p);

    setTimeout(()=>{

        p.style.opacity = "1";

        p.style.transform = "translateY(0)";

    },100);

    currentParagraph++;

}

nextParagraph.onclick = showNextParagraph;