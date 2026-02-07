window.onload = function() {
    let pad = 160, bx = 200, by = 200, bdx = 4, bdy = -4, sc = 0;
    let gameActive = true;

    function draw() {
        if (!gameActive) return;

        ctx.fillStyle = "black"; 
        ctx.fillRect(0, 0, 400, 400);
        
        // Paleta
        ctx.fillStyle = "white"; 
        ctx.fillRect(pad, 380, 80, 10);
        
        // Mingea
        ctx.fillStyle = "yellow"; 
        ctx.beginPath(); 
        ctx.arc(bx, by, 10, 0, Math.PI * 2); 
        ctx.fill();
        
        bx += bdx; 
        by += bdy;

        // Ricoșeu pereți
        if (bx < 10 || bx > 390) bdx = -bdx;
        if (by < 10) bdy = -bdy;

        // Ricoșeu paletă
        if (by > 370 && bx > pad && bx < pad + 80) {
            bdy = -bdy; 
            sc++; 
            document.getElementById('score').innerText = sc;
            // Creștem viteza ușor
            bdx *= 1.05;
            bdy *= 1.05;
        }

        // Ai pierdut
        if (by > 400) {
            gameActive = false;
            showGameOver(sc); // Folosește funcția din joc.html
            return;
        }

        requestAnimationFrame(draw);
    }

    canvas.onmousemove = e => {
        let rect = canvas.getBoundingClientRect();
        pad = e.clientX - rect.left - 40;
        // Limităm paleta în interiorul canvas-ului
        if (pad < 0) pad = 0;
        if (pad > 320) pad = 320;
    };

    draw();
};