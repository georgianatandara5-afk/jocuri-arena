window.onload = function() {
    let tabla = ["", "", "", "", "", "", "", "", ""];
    let jucator = "X";
    let winLine = null;
    let gameActive = true;

    function drawBoard() {
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, 400, 400);

        // Linii de tabel cu Glow
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 5;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        for(let i=1; i<3; i++) {
            ctx.moveTo(i * 133, 20); ctx.lineTo(i * 133, 380);
            ctx.moveTo(20, i * 133); ctx.lineTo(380, i * 133);
        }
        ctx.stroke();

        // Desenare Simboluri
        tabla.forEach((val, i) => {
            if (!val) return;
            let x = (i % 3) * 133 + 66;
            let y = Math.floor(i / 3) * 133 + 66;
            
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = "bold 80px Arial";
            
            if (val === "X") {
                ctx.shadowBlur = 20; ctx.shadowColor = "#00f2ff";
                ctx.fillStyle = "#00f2ff";
                ctx.fillText("X", x, y);
            } else {
                ctx.shadowBlur = 20; ctx.shadowColor = "#ff0055";
                ctx.fillStyle = "#ff0055";
                ctx.fillText("O", x, y);
            }
        });

        // Linie de câștig animată
        if (winLine) {
            ctx.strokeStyle = "white";
            ctx.lineWidth = 8;
            ctx.shadowBlur = 30; ctx.shadowColor = "white";
            ctx.beginPath();
            let start = getPos(winLine[0]);
            let end = getPos(winLine[2]);
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();
        }
        ctx.shadowBlur = 0;
    }

    function getPos(i) {
        return { x: (i % 3) * 133 + 66, y: Math.floor(i / 3) * 133 + 66 };
    }

    canvas.onclick = (e) => {
        if (!gameActive || jucator === "O") return;
        let rect = canvas.getBoundingClientRect();
        let col = Math.floor((e.clientX - rect.left) / 133);
        let row = Math.floor((e.clientY - rect.top) / 133);
        let index = row * 3 + col;

        if (tabla[index] === "") {
            tabla[index] = "X";
            if (checkWin("X")) return;
            jucator = "O";
            drawBoard();
            setTimeout(autoMove, 600);
        }
    };

    function autoMove() {
        let libere = tabla.map((v, i) => v === "" ? i : null).filter(v => v !== null);
        if (libere.length > 0 && gameActive) {
            let move = libere[Math.floor(Math.random() * libere.length)];
            tabla[move] = "O";
            if (checkWin("O")) return;
            jucator = "X";
            drawBoard();
        }
    }

    function checkWin(p) {
        const linii = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        for (let l of linii) {
            if (tabla[l[0]] === p && tabla[l[1]] === p && tabla[l[2]] === p) {
                winLine = l;
                drawBoard();
                gameActive = false;
                setTimeout(() => showGameOver(p === "X" ? 50 : 0), 1000);
                return true;
            }
        }
        if (!tabla.includes("")) { gameActive = false; showGameOver(10); return true; }
        return false;
    }

    setInterval(drawBoard, 100); // Redesenare constantă pentru efectul de glow
};