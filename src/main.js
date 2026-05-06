const randomAdvice = document.getElementById('btn');
const adviceOutput = document.getElementById('advice-output')
const idNumber = document.getElementById('id-output')
randomAdvice.addEventListener('click', getAdvice);
getAdvice();
async function getAdvice() {
    const rawAdviceData = await fetch("https://api.adviceslip.com/advice");
    const AdviceData = await rawAdviceData.json();
    idNumber.textContent = "";
    adviceOutput.textContent = "";
    idNumber.textContent = AdviceData.slip.id;
    adviceOutput.textContent = AdviceData.slip.advice;
    randomAdvice.classList.add("your-glow-class")
    setTimeout(() => {
        randomAdvice.classList.remove("your-glow-class")
    }, 15000)
}