// Tab Switching Logic
function openTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
}

// Update Slider Labels & Power Calculations
function updateLabels() {
    const len = parseFloat(document.getElementById('fiber-len').value);
    document.getElementById('len-val').innerText = len;

    // Total Loss = (Length * 0.2 dB/km) + 1.5 dB MUX/DEMUX insertion loss
    const totalLoss = (len * 0.2) + 1.5;

    for (let i = 1; i <= 3; i++) {
        const pwr = parseFloat(document.getElementById(`ch${i}-pwr`).value);
        const enabled = document.getElementById(`ch${i}-en`).checked;
        document.getElementById(`ch${i}-val`).innerText = pwr;

        const outEl = document.getElementById(`out${i}`);
        if (enabled) {
            const outPwr = (pwr - totalLoss).toFixed(1);
            outEl.innerText = `${outPwr} dBm`;
            outEl.style.color = outPwr < -25 ? '#ef4444' : '#38bdf8';
        } else {
            outEl.innerText = 'OFF';
            outEl.style.color = '#64748b';
        }
    }
}

// Canvas Animation Loop for WDM Light Waves
const canvas = document.getElementById('wdmCanvas');
const ctx = canvas.getContext('2d');
let phase = 0;

function drawSystem() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const ch1En = document.getElementById('ch1-en').checked;
    const ch2En = document.getElementById('ch2-en').checked;
    const ch3En = document.getElementById('ch3-en').checked;

    const p1 = document.getElementById('ch1-pwr').value / 10;
    const p2 = document.getElementById('ch2-pwr').value / 10;
    const p3 = document.getElementById('ch3-pwr').value / 10;
    const len = document.getElementById('fiber-len').value;
    const attenFactor = Math.max(0.2, 1 - (len / 130));

    // Coordinates
    const txX = 80;
    const muxX = 240;
    const demuxX = 560;
    const rxX = 720;
    const yPositions =;
    const colors = ['#ef4444', '#22c55e', '#3b82f6'];
    const activeStates = [ch1En, ch2En, ch3En];
    const powers = [p1, p2, p3];

    // 1. Draw Input Fibers & Waves (Tx -> MUX)
    for (let i = 0; i < 3; i++) {
        drawLine(txX, yPositions[i], muxX, 240, '#334155', 4);
        if (activeStates[i]) {
            drawWaveSegment(txX, yPositions[i], muxX, 240, colors[i], powers[i] * 8, 0.08, phase);
        }
    }

    // 2. Draw Main Fiber & Multiplexed Signal (MUX -> DEMUX)
    drawLine(muxX, 240, demuxX, 240, '#334155', 10);
    if (ch1En || ch2En || ch3En) {
        for (let i = 0; i < 3; i++) {
            if (activeStates[i]) {
                drawWaveSegment(muxX, 240, demuxX, 240, colors[i], powers[i] * 7 * attenFactor, 0.06 + (i * 0.02), phase + i);
            }
        }
    }

    // 3. Draw Output Fibers & Waves (DEMUX -> Rx)
    for (let i = 0; i < 3; i++) {
        drawLine(demuxX, 240, rxX, yPositions[i], '#334155', 4);
        if (activeStates[i]) {
            drawWaveSegment(demuxX, 240, rxX, yPositions[i], colors[i], powers[i] * 8 * attenFactor, 0.08, phase);
        }
    }

    // 4. Draw Hardware Blocks (Tx, MUX, DEMUX, Rx)
    for (let i = 0; i < 3; i++) {
        drawBlock(txX - 50, yPositions[i] - 20, 60, 40, `Tx ${i+1}`, colors[i]);
        drawBlock(rxX - 10, yPositions[i] - 20, 60, 40, `Rx ${i+1}`, activeStates[i] ? colors[i] : '#475569');
    }

    // MUX & DEMUX Trapezoids
    drawTrapezoid(muxX - 20, 50, 140, 60, 'MUX');
    drawTrapezoid(demuxX - 30, 50, 60, 140, 'DEMUX');

    // Fiber Label
    ctx.fillStyle = '#94a3b8';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Single-Mode Optical Fiber (${len} km)`, (muxX + demuxX) / 2, 215);

    phase -= 0.15;
    updateLabels();
    requestAnimationFrame(drawSystem);
}

function drawLine(x1, y1, x2, y2, color, width) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
}

function drawWaveSegment(x1, y1, x2, y2, color, amp, freq, phaseOffset) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    const steps = 60;
    for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const x = x1 + (x2 - x1) * t;
        const baseY = y1 + (y2 - y1) * t;
        const y = baseY + Math.sin(s * freq * 10 + phaseOffset) * amp;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();
}

function drawBlock(x, y, w, h, label, borderColor) {
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + h / 2 + 5);
}

function drawTrapezoid(x, w, leftH, rightH, label) {
    const yCenter = 240;
    ctx.beginPath();
    ctx.moveTo(x, yCenter - leftH / 2);
    ctx.lineTo(x + w, yCenter - rightH / 2);
    ctx.lineTo(x + w, yCenter + rightH / 2);
    ctx.lineTo(x, yCenter + leftH / 2);
    ctx.closePath();

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, yCenter + 4);
}

// Quiz Evaluation
function checkQuiz() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const res = document.getElementById('quiz-result');

    if (!q1 || !q2) {
        res.style.color = '#eab308';
        res.innerText = 'Please answer all questions before submitting.';
        return;
    }

    let score = 0;
    if (q1.value === 'b') score++;
    if (q2.value === 'c') score++;

    res.style.color = score === 2 ? '#22c55e' : '#38bdf8';
    res.innerText = `You scored ${score} out of 2!`;
}

// Start Animation
drawSystem();

