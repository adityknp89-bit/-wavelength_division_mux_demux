// data of all section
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
        <p class="experiment-text"><strong>Q1. What does WDM stand for?</strong></p>
        <p>
            <input type="radio" name="q1" value="a"> Wave Division Modulation<br>
            <input type="radio" name="q1" value="b"> Wavelength Division Multiplexing<br>
            <input type="radio" name="q1" value="c"> Wireless Data Multiplexing
        </p>

        <p class="experiment-text"><strong>Q2. What is the main purpose of WDM?</strong></p>
        <p>
            <input type="radio" name="q2" value="a"> To increase signal noise<br>
            <input type="radio" name="q2" value="b"> To transmit multiple optical signals through a single fibre<br>
            <input type="radio" name="q2" value="c"> To convert light into sound
        </p>

        <p class="experiment-text"><strong>Q3. Which medium is used in WDM communication?</strong></p>
        <p>
            <input type="radio" name="q3" value="a"> Optical fibre<br>
            <input type="radio" name="q3" value="b"> Copper wire<br>
            <input type="radio" name="q3" value="c"> Coaxial cable
        </p>

        <p class="experiment-text"><strong>Q4. What is multiplexing?</strong></p>
        <p>
            <input type="radio" name="q4" value="a"> Separating signals<br>
            <input type="radio" name="q4" value="b"> Combining multiple signals into one transmission medium<br>
            <input type="radio" name="q4" value="c"> Removing signals
        </p>

        <p class="experiment-text"><strong>Q5. Which property of light is used in WDM?</strong></p>
        <p>
            <input type="radio" name="q5" value="a"> Wavelength<br>
            <input type="radio" name="q5" value="b"> Temperature<br>
            <input type="radio" name="q5" value="c"> Pressure
        </p>

        <p class="experiment-text"><strong>Q6. What is the function of a multiplexer?</strong></p>
        <p>
            <input type="radio" name="q6" value="a"> Separate optical signals<br>
            <input type="radio" name="q6" value="b"> Combine different wavelengths<br>
            <input type="radio" name="q6" value="c"> Generate electrical power
        </p>

        <p class="experiment-text"><strong>Q7. What is the function of a demultiplexer?</strong></p>
        <p>
            <input type="radio" name="q7" value="a"> Combine signals<br>
            <input type="radio" name="q7" value="b"> Separate different wavelengths<br>
            <input type="radio" name="q7" value="c"> Increase cable length
        </p>

        <p class="experiment-text"><strong>Q8. Which device generates optical signals?</strong></p>
        <p>
            <input type="radio" name="q8" value="a"> LED or Laser diode<br>
            <input type="radio" name="q8" value="b"> Speaker<br>
            <input type="radio" name="q8" value="c"> Microphone
        </p>

        <p class="experiment-text"><strong>Q9. What does DWDM stand for?</strong></p>
        <p>
            <input type="radio" name="q9" value="a"> Digital Wave Division Modulation<br>
            <input type="radio" name="q9" value="b"> Dense Wavelength Division Multiplexing<br>
            <input type="radio" name="q9" value="c"> Direct Wireless Data Multiplexing
        </p>

        <p class="experiment-text"><strong>Q10. Which is an important advantage of WDM?</strong></p>
        <p>
            <input type="radio" name="q10" value="a"> Reduced data capacity<br>
            <input type="radio" name="q10" value="b"> Increased transmission capacity<br>
            <input type="radio" name="q10" value="c"> Increased signal distortion
        </p>

        <button onclick="checkPretest()"
        style="padding: 8px 16px; background: #2c4f6e;
        color: white; border: none; border-radius: 4px;">
        Submit Answer
        </button>

        <p id="pretest-result" style="margin-top: 15px; font-weight: bold;"></p>
    `
},

  
procedure: {
    title: "Procedure",
    body: `
        <ol style="margin-left: 20px; line-height: 1.8;">
            <li>Navigate to the <strong>Simulation</strong> tab from the left sidebar.</li>

            <li>Observe the WDM system setup, including laser sources, MUX, optical fibre, DEMUX, and receiver section.</li>

            <li>Turn ON one or more laser sources (<strong>&lambda;1 = 1550 nm</strong>, <strong>&lambda;2 = 1552 nm</strong>, <strong>&lambda;3 = 1554 nm</strong>).</li>

            <li>Select different combinations of laser sources to generate optical signals at different wavelengths.</li>

            <li>Observe the output of each active laser source and note its corresponding wavelength.</li>

            <li>Observe how the <strong>MUX</strong> combines all active wavelengths into a single optical fibre channel.</li>

            <li>Monitor the transmission of combined optical signals through the optical fibre.</li>

            <li>Check the output at the <strong>DEMUX</strong> receiver end to verify successful separation of different wavelengths.</li>

            <li>Observe the individual output channels and compare them with their corresponding input wavelengths.</li>

            <li>Repeat the simulation by turning ON and OFF different laser sources and observe the changes in the output.</li>

            <li>Record the observations and verify that multiple optical signals can be transmitted through a single optical fibre using WDM technology.</li>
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
    body: `
        <p class="experiment-text"><strong>Q1. What is the main function of an Optical Add-Drop Multiplexer (OADM)?</strong></p>
        <p>
            <input type="radio" name="pq1" value="a"> To generate optical signals<br>
            <input type="radio" name="pq1" value="b"> To add or remove selected wavelengths<br>
            <input type="radio" name="pq1" value="c"> To convert light into sound
        </p>

        <p class="experiment-text"><strong>Q2. What is the difference between CWDM and DWDM?</strong></p>
        <p>
            <input type="radio" name="pq2" value="a"> They use different fibres<br>
            <input type="radio" name="pq2" value="b"> They differ mainly in wavelength channel spacing<br>
            <input type="radio" name="pq2" value="c"> They use electrical signals only
        </p>

        <p class="experiment-text"><strong>Q3. Which component combines multiple optical wavelengths?</strong></p>
        <p>
            <input type="radio" name="pq3" value="a"> Optical Multiplexer<br>
            <input type="radio" name="pq3" value="b"> Photodetector<br>
            <input type="radio" name="pq3" value="c"> Optical Receiver
        </p>

        <p class="experiment-text"><strong>Q4. What is the function of an optical demultiplexer?</strong></p>
        <p>
            <input type="radio" name="pq4" value="a"> Combine different wavelengths<br>
            <input type="radio" name="pq4" value="b"> Separate different wavelengths<br>
            <input type="radio" name="pq4" value="c"> Generate optical power
        </p>

        <p class="experiment-text"><strong>Q5. Which wavelength region is widely used in optical fibre communication?</strong></p>
        <p>
            <input type="radio" name="pq5" value="a"> 1310 nm and 1550 nm<br>
            <input type="radio" name="pq5" value="b"> 100 nm and 200 nm<br>
            <input type="radio" name="pq5" value="c"> 500 nm and 600 nm
        </p>

        <p class="experiment-text"><strong>Q6. What is the main advantage of DWDM?</strong></p>
        <p>
            <input type="radio" name="pq6" value="a"> Lower transmission capacity<br>
            <input type="radio" name="pq6" value="b"> Higher data transmission capacity<br>
            <input type="radio" name="pq6" value="c"> No need for optical fibre
        </p>

        <p class="experiment-text"><strong>Q7. Which device converts an optical signal into an electrical signal?</strong></p>
        <p>
            <input type="radio" name="pq7" value="a"> Multiplexer<br>
            <input type="radio" name="pq7" value="b"> Photodetector<br>
            <input type="radio" name="pq7" value="c"> Optical Filter
        </p>

        <p class="experiment-text"><strong>Q8. What is the role of optical filters in WDM?</strong></p>
        <p>
            <input type="radio" name="pq8" value="a"> Select or separate specific wavelengths<br>
            <input type="radio" name="pq8" value="b"> Increase cable resistance<br>
            <input type="radio" name="pq8" value="c"> Generate electrical signals
        </p>

        <p class="experiment-text"><strong>Q9. Which of the following is an application of WDM?</strong></p>
        <p>
            <input type="radio" name="pq9" value="a"> Optical fibre communication networks<br>
            <input type="radio" name="pq9" value="b"> Battery charging<br>
            <input type="radio" name="pq9" value="c"> Audio recording
        </p>

        <p class="experiment-text"><strong>Q10. What happens when multiple wavelengths are combined in a WDM system?</strong></p>
        <p>
            <input type="radio" name="pq10" value="a"> They travel through a single optical fibre<br>
            <input type="radio" name="pq10" value="b"> They are converted into sound<br>
            <input type="radio" name="pq10" value="c"> They stop transmitting
        </p>

        <button onclick="checkPosttest()"
        style="padding: 8px 16px; background: #2c4f6e;
        color: white; border: none; border-radius: 4px; cursor: pointer;">
        Submit Answer
        </button>

        <p id="posttest-result"
        style="margin-top: 15px; font-weight: bold;"></p>
    `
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

// for handle the sidebar click
document.addEventListener("DOMContentLoaded", () => {
    const menuLinks = document.querySelectorAll(".sidebar ul li a");
    const contentArea = document.querySelector(".content");

    menuLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // Active  class change
            menuLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");

            // extrackt the section name (like 'Aim' -> 'aim')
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

// Pretest answer check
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

// Simulation update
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
