window.onload = function() {
    let tx, ty, sc = 0, timeLeft = 30, radius = 30;
    let gameActive = true;

    function newTarget() {
        tx = Math.random() * 340 + 30;
        ty = Math.random() * 340 + 30;
        radius = 30;
    }

    canvas.onclick = e => {
        let rect = canvas.getBoundingClientRect();
        if (Math.hypot(e.clientX - rect.left - tx, e.clientY - rect.top - ty) < radius) {
            sc += Math.ceil(radius); // Mai multe puncte dacă e mai mare
            document.getElementById('score').innerText = sc;
            newTarget();
        }
    };

    let timer = setInterval(() => { 
        timeLeft--; 
        if(timeLeft <= 0) { clearInterval(timer); gameActive = false; showGameOver(sc); }
    }, 1000);

    function draw() {
        if (!gameActive) return;
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)"; // Efect de trail/urme
        ctx.fillRect(0, 0, 400, 400);

        radius -= 0.2; // Ținta se micșorează!
        if (radius <= 5) newTarget();

        // Desenare țintă cu gradient
        let grad = ctx.createRadialGradient(tx, ty, 2, tx, ty, radius);
        grad.addColorStop(0, "white");
        grad.addColorStop(1, "cyan");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(tx, ty, radius, 0, Math.PI*2); ctx.fill();

        requestAnimationFrame(draw);
    }
    newTarget(); draw();
};