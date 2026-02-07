window.onload = function() {
    const cuvinte = ["PYTHON", "TERMINAL", "SERVER", "DATABASE", "GAMER", "ROBOT"];
    let cuvant = cuvinte[Math.floor(Math.random() * cuvinte.length)];
    let greseli = 0, ghicite = [], gameActive = true;

    function draw() {
        // Efect de pâlpâire (flicker)
        ctx.fillStyle = Math.random() > 0.98 ? "#111" : "#050505";
        ctx.fillRect(0, 0, 400, 400);

        ctx.strokeStyle = "#334155"; ctx.lineWidth = 10;
        // Baza stilizată
        ctx.strokeRect(50, 340, 300, 10);
        ctx.beginPath(); ctx.moveTo(100, 340); ctx.lineTo(100, 50); ctx.lineTo(250, 50); ctx.lineTo(250, 80); ctx.stroke();

        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4;
        ctx.shadowBlur = 10; ctx.shadowColor = "white";

        if(greseli > 0) { ctx.beginPath(); ctx.arc(250, 110, 25, 0, 7); ctx.stroke(); } // Cap
        if(greseli > 1) { ctx.moveTo(250, 135); ctx.lineTo(250, 240); ctx.stroke(); } // Corp
        if(greseli > 2) { ctx.moveTo(250, 160); ctx.lineTo(210, 200); ctx.stroke(); } // Mana stanga
        if(greseli > 3) { ctx.moveTo(250, 160); ctx.lineTo(290, 200); ctx.stroke(); } // Mana dreapta
        if(greseli > 4) { ctx.moveTo(250, 240); ctx.lineTo(210, 300); ctx.stroke(); } // Picior stang
        if(greseli > 5) { ctx.moveTo(250, 240); ctx.lineTo(290, 300); ctx.stroke(); } // Picior drept

        ctx.shadowBlur = 0;
        ctx.font = "bold 35px Courier New";
        ctx.fillStyle = "cyan";
        let display = cuvant.split("").map(l => ghicite.includes(l) ? l : "_").join(" ");
        ctx.fillText(display, 50, 385);

        if(!display.includes("_") && gameActive) { gameActive = false; setTimeout(() => showGameOver(100), 1000); }
        if(greseli >= 6 && gameActive) { gameActive = false; setTimeout(() => showGameOver(0), 1000); }
        
        requestAnimationFrame(draw);
    }

    window.onkeydown = (e) => {
        let l = e.key.toUpperCase();
        if(l.length === 1 && l >= 'A' && l <= 'Z' && !ghicite.includes(l)) {
            if(cuvant.includes(l)) ghicite.push(l); else greseli++;
        }
    };
    draw();
};