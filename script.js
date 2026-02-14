/* Floating Hearts */
function startHearts() {
    setInterval(function() {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 20) + "px";
        document.body.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 5000);
    }, 300);
}

/* Confetti Effect */
function startConfetti() {
    setInterval(function() {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 60%)`;
        confetti.style.width = Math.random()*10+5 + "px";
        confetti.style.height = Math.random()*10+5 + "px";
        document.body.appendChild(confetti);
        setTimeout(() => { confetti.remove(); }, 5000);
    }, 200);
}

/* Navigation Functions */
function goToPage1() { window.location.href = "page1.html"; }
function goToPage2() { window.location.href = "page2.html"; }

/* Background Music */
function playMusic() {
    let audio = document.getElementById("bgMusic");
    if(audio){ audio.play(); }
}
