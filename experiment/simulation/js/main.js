// सभी सेक्शन्स का डेटा
const labContent = {
    aim: {
        title: "Wavelength Division Multiplexing (WDM)",
        body: `<p class="experiment-text">To Study and Analyze the Working Principle of Wavelength Division Multiplexing (WDM) System in Optical Fiber Communication.</p>`
    },
    theory: {
        title: "Theory",
        body: `
            <p class="experiment-text">
                <strong>Wavelength Division Multiplexing (WDM)</strong> is a fiber-optic transmission technique that enables the use of multiple light wavelengths (colors) to send data over the same optical fiber medium simultaneously.
            </p><br>
            <ul style="margin-left: 20px; line-height: 1.8;">
                <li><strong>Multiplexer (MUX):</strong> Combines multiple optical signals of different wavelengths into a single fiber at the transmitter end.</li>
                <li><strong>Optical Fiber:</strong> Carries the combined multi-wavelength light signal over long distances with minimal loss.</li>
                <li><strong>Demultiplexer (DEMUX):</strong> Separates the combined signal back into individual wavelengths at the receiver end.</li>
            </ul>
        `
    },
    pretest: {
        title: "Pretest",
        body: `
            <p class="experiment-text"><strong>Q1. What does WDM stand for in optical communication?</strong></p>
            <p style="margin: 10px 0 20px 0;">
                <input type="radio" name="q1" value="a"> Wave Division Modulation<br>
                <input type="radio" name="q1" value="b"> Wavelength Division Multiplexing<br>
                <input type="radio" name="q1" value="c"> Wireless Data Multiplexing
            </p>
            <button onclick="checkPretest()" style="padding: 8px 16px; background: #2c4f6e; color: white; border: none; border-radius: 4px; cursor: pointer;">Submit Answer</button>
            <p id="pretest-result" style="margin-top: 15px; font-weight: bold;"></p>
        `
    },
    procedure: {
        title: "Procedure",
        body: `
            <ol style="margin-left: 20px; line-height: 1.8;">
                <li>Navigate to the <strong>Simulation</strong> tab from the left sidebar.</li>
                <li>Turn ON one or more laser sources (<strong>&lambda;1 = 1550 nm</strong>, <strong>&lambda;2 = 1552 nm</strong>, <strong>&lambda;3 = 1554 nm</strong>).</li>
                <li>Observe how the <strong>MUX</strong> combines the active wavelengths into a single optical fiber channel.</li>
                <li>Check the output at the <strong>DEMUX</strong> receiver end to verify successful signal separation.</li>
            </ol>
        `
    },
    simulation: {
        title: "WDM System Simulation",
        body: `
            <div style="border: 1px solid #ccc; padding: 20px; border-radius: 8px; background: #f9f9f9;">
                <p style="margin-bottom: 15px;"><strong>Select Input Laser Wavelengths (Transmitter):</strong></p>
                
                <label style="margin-right: 15px; color: red; font-weight: bold;">
                    <input type="checkbox" id="ch1" onchange="updateSimulation()" checked> &lambda;1 (1550 nm - Red)
                </label>
                <label style="margin-right: 15px; color: green; font-weight: bold;">
                    <input type="checkbox" id="ch2" onchange="updateSimulation()"> &lambda;2 (1552 nm - Green)
                </label>
                <label style="color: blue; font-weight: bold;">
                    <input type="checkbox" id="ch3" onchange="updateSimulation()"> &lambda;3 (1554 nm - Blue)
                </label>

                <!-- Visual Block Diagram -->
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 30px; text-align: center;">
                    <div style="padding: 15px; background: #2c4f6e; color: white; border-radius: 5px; width: 110px;">
                        <strong>MUX</strong><br><small>(Combiner)</small>
                    </div>
                    
                    <div id="fiber-channel" style="flex: 1; height: 12px; background: red; margin: 0 10px; border-radius: 6px; transition: 0.3s;"></div>
                    
                    <div style="padding: 15px; background: #2c4f6e; color: white; border-radius: 5px; width: 110px;">
                        <strong>DEMUX</strong><br><small>(Splitter)</small>
                    </div>
                </div>

                <div id="sim-status" style="margin-top: 25px; padding: 12px; background: #eef6fa; border-left: 4px solid #2b7a9b;">
                    Active Channel in Fiber: <strong>&lambda;1 (1550 nm)</strong> | Bandwidth Utilization: <strong>33.3%</strong>
                </div>
            </div>
        `
    },
    posttest: {
        title: "Posttest",
        body: `<p class="experiment-text">1. Explain the role of an Optical Add-Drop Multiplexer (OADM) in a WDM network.<br><br>2. What is the difference between CWDM and DWDM?</p>`
    },
    references: {
        title: "References",
        body: `
            <ul style="margin-left: 20px; line-height: 1.8;">
                <li>Gerd Keiser, <em>Optical Fiber Communications</em>, McGraw-Hill Education.</li>
                <li>John M. Senior, <em>Optical Fiber Communications: Principles and Practice</em>, Pearson.</li>
            </ul>
        `
    },
    feedback: {
        title: "Feedback",
        body: `<p class="experiment-text">Thank you for performing the WDM Virtual Lab experiment. Please share your suggestions to improve this simulation.</p>`
    }
};

// साइडबार क्लिक हैंडल करने के लिए
document.addEventListener("DOMContentLoaded", () => {
    const menuLinks = document.querySelectorAll(".sidebar ul li a");
    const contentArea = document.querySelector(".content");

    menuLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // Active क्लास बदलें
            menuLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");

            // सेक्शन का नाम निकालें (जैसे 'Aim' -> 'aim')
            const sectionKey = link.textContent.trim().toLowerCase();

            if (labContent[sectionKey]) {
                contentArea.innerHTML = `
                    <h1 class="experiment-title">${labContent[sectionKey].title}</h1>
                    ${labContent[sectionKey].body}
                `;
            }
        });
    });
});

// Pretest आंसर चेक करने का फ़ंक्शन
function checkPretest() {
    const selected = document.querySelector('input[name="q1"]:checked');
    const resultBox = document.getElementById("pretest-result");
    if (!selected) {
        resultBox.style.color = "orange";
        resultBox.textContent = "Please select an option first!";
        return;
    }
    if (selected.value === "b") {
        resultBox.style.color = "green";
        resultBox.textContent = "Correct! WDM stands for Wavelength Division Multiplexing.";
    } else {
        resultBox.style.color = "red";
        resultBox.textContent = "Incorrect. Try again!";
    }
}

// Simulation अपडेट करने का फ़ंक्शन
function updateSimulation() {
    const c1 = document.getElementById("ch1").checked;
    const c2 = document.getElementById("ch2").checked;
    const c3 = document.getElementById("ch3").checked;
    
    const fiber = document.getElementById("fiber-channel");
    const status = document.getElementById("sim-status");

    let activeChannels = [];
    let colors = [];

    if (c1) { activeChannels.push("λ1 (1550 nm)"); colors.push("red"); }
    if (c2) { activeChannels.push("λ2 (1552 nm)"); colors.push("green"); }
    if (c3) { activeChannels.push("λ3 (1554 nm)"); colors.push("blue"); }

    const utilization = ((activeChannels.length / 3) * 100).toFixed(1);

    if (activeChannels.length === 0) {
        fiber.style.background = "#cccccc";
        status.innerHTML = `Active Channel in Fiber: <strong>None (No Signal)</strong> | Bandwidth Utilization: <strong>0%</strong>`;
    } else if (colors.length === 1) {
        fiber.style.background = colors[0];
        status.innerHTML = `Active Channel in Fiber: <strong>${activeChannels.join(", ")}</strong> | Bandwidth Utilization: <strong>${utilization}%</strong>`;
    } else {
        fiber.style.background = `linear-gradient(to right, ${colors.join(", ")})`;
        status.innerHTML = `Multiplexed Channels in Fiber: <strong>${activeChannels.join(" + ")}</strong> | Bandwidth Utilization: <strong>${utilization}%</strong>`;
    }
}
