window.onload = function() {
    let sc = 0, playerY = 0, velocity = 0, gravity = 0.8;
    let obstacles = [], particles = [], gameActive = true, frame = 0;

    // --- MOTORUL AUDIO ---
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playSound(freq, type, duration) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    function playJumpSound() {
        // Sunet care urcă în frecvență (Boing)
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    }

    function playCrashSound() {
        // Zgomot alb pentru explozie
        playSound(100, 'sawtooth', 0.5);
    }
    // ----------------------

    function createExplosion(x, y) {
        playCrashSound();
        for(let i=0; i<12; i++) {
            particles.push({x: x, y: y, vx: (Math.random()-0.5)*12, vy: (Math.random()-0.5)*12, life: 1});
        }
    }

    function drawRobot(x, y) {
        ctx.shadowBlur = 10; ctx.shadowColor = "#00f2ff";
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(x, y, 30, 30);
        ctx.fillStyle = "#00f2ff"; ctx.fillRect(x + 18, y + 6, 8, 4);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 15, y); ctx.lineTo(x + 15, y - 8); ctx.stroke();
        ctx.fillStyle = "red"; ctx.fillRect(x + 13, y - 10, 4, 4);
        ctx.shadowBlur = 0;
    }

    function draw() {
        if (!gameActive) {
            ctx.fillStyle = "#050505"; ctx.fillRect(0,0,400,400);
            particles.forEach(p => {
                ctx.fillStyle = `rgba(255, 50, 50, ${p.life})`;
                ctx.fillRect(p.x, p.y, 4, 4);
                p.x += p.vx; p.y += p.vy; p.life -= 0.02;
            });
            return;
        }

        ctx.fillStyle = "#0a0a0f"; ctx.fillRect(0, 0, 400, 400);
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 350); ctx.lineTo(400, 350); ctx.stroke();

        velocity += gravity;
        playerY += velocity;
        if (playerY >= 0) { playerY = 0; velocity = 0; }

        drawRobot(50, 320 + playerY);

        if (frame % 70 === 0) obstacles.push({ x: 400, w: 25 + Math.random()*25 });

        obstacles.forEach((obs, i) => {
            obs.x -= 6 + (sc/8);
            ctx.fillStyle = "#ff0055";
            ctx.shadowBlur = 15; ctx.shadowColor = "#ff0055";
            ctx.fillRect(obs.x, 320, obs.w, 30);
            ctx.shadowBlur = 0;

            if (obs.x < 80 && obs.x + obs.w > 50 && playerY > -25) {
                gameActive = false;
                createExplosion(65, 335 + playerY);
                setTimeout(() => showGameOver(sc), 600);
            }
            if (obs.x < -obs.w) { obstacles.splice(i, 1); sc++; document.getElementById('score').innerText = sc; }
        });
        frame++; requestAnimationFrame(draw);
    }

    const jump = () => { 
        if(playerY === 0 && gameActive) {
            velocity = -16;
            playJumpSound();
        }
    };
    
    window.addEventListener("keydown", (e) => {
        if(["Space", "ArrowUp", "KeyW"].includes(e.code)) {
            e.preventDefault();
            jump();
        }
    });
    canvas.onclick = jump;
    draw();
};