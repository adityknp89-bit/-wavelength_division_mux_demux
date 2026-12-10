
/* =====================================
   1. SIDEBAR NAVIGATION
===================================== */

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);
    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.goto);
    });
});

/* MOBILE MENU */

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});


/* =====================================
   2. PRETEST QUESTIONS
===================================== */

const pretestData = [

{
    q: "What is the full form of WDM?",
    o: [
        "Wave Data Multiplexing",
        "Wavelength Division Multiplexing",
        "Wireless Data Management",
        "Wave Division Management"
    ],
    a: 1
},

{
    q: "WDM is mainly used in which type of communication?",
    o: [
        "Optical Fiber Communication",
        "Radio Communication",
        "Satellite Navigation",
        "Bluetooth Communication"
    ],
    a: 0
},

{
    q: "What is the main function of a MUX?",
    o: [
        "Separate signals",
        "Combine optical signals",
        "Delete signals",
        "Stop transmission"
    ],
    a: 1
},

{
    q: "What is the main function of a DEMUX?",
    o: [
        "Generate light",
        "Combine signals",
        "Separate signals",
        "Store data"
    ],
    a: 2
},

{
    q: "Which medium is used to transmit optical signals?",
    o: [
        "Copper wire",
        "Optical fiber",
        "Plastic sheet",
        "Radio antenna"
    ],
    a: 1
},

{
    q: "Wavelength is represented by which symbol?",
    o: [
        "Alpha (α)",
        "Beta (β)",
        "Lambda (λ)",
        "Gamma (γ)"
    ],
    a: 2
},

{
    q: "Wavelength in optical communication is commonly measured in:",
    o: [
        "Kilograms",
        "Seconds",
        "Nanometres",
        "Litres"
    ],
    a: 2
},

{
    q: "Which device separates different wavelengths?",
    o: [
        "Multiplexer",
        "Demultiplexer",
        "Amplifier",
        "Modulator"
    ],
    a: 1
},

{
    q: "What is the main advantage of WDM?",
    o: [
        "Reduces communication capacity",
        "Increases fiber capacity",
        "Stops data transmission",
        "Increases cable length only"
    ],
    a: 1
},

{
    q: "Which of the following is a type of WDM?",
    o: [
        "CWDM",
        "CDMA",
        "FDMA",
        "TDMA"
    ],
    a: 0
}

];


/* =====================================
   3. POSTTEST QUESTIONS
===================================== */

const posttestData = [

{
    q: "In a WDM system, multiple signals are transmitted using:",
    o: [
        "Different frequencies of sound",
        "Different wavelengths of light",
        "Different copper wires",
        "Different batteries"
    ],
    a: 1
},

{
    q: "Which component combines optical channels?",
    o: [
        "DEMUX",
        "Optical Receiver",
        "MUX",
        "Detector"
    ],
    a: 2
},

{
    q: "Which component is used after the optical fiber at the receiving end?",
    o: [
        "Multiplexer",
        "Demultiplexer",
        "Transmitter",
        "Laser source"
    ],
    a: 1
},

{
    q: "How many wavelengths can be transmitted through a WDM fiber?",
    o: [
        "Only one",
        "Multiple wavelengths",
        "No wavelengths",
        "Only two"
    ],
    a: 1
},

{
    q: "What does CWDM stand for?",
    o: [
        "Coarse Wavelength Division Multiplexing",
        "Common Wave Data Multiplexing",
        "Central Wavelength Division Management",
        "Coherent Wave Data Modulation"
    ],
    a: 0
},

{
    q: "What does DWDM stand for?",
    o: [
        "Digital Wave Division Method",
        "Dense Wavelength Division Multiplexing",
        "Data Wave Distribution Method",
        "Direct Wavelength Data Management"
    ],
    a: 1
},

{
    q: "What is the purpose of optical receivers?",
    o: [
        "Generate wavelengths",
        "Detect optical signals",
        "Combine wavelengths",
        "Separate fiber cables"
    ],
    a: 1
},

{
    q: "Which unit is equal to 10⁻⁹ metre?",
    o: [
        "Micrometre",
        "Millimetre",
        "Nanometre",
        "Kilometre"
    ],
    a: 2
},

{
    q: "Which of the following is an application of WDM?",
    o: [
        "Optical communication networks",
        "Mechanical engines",
        "Water pumps",
        "Electric heaters"
    ],
    a: 0
},

{
    q: "What happens after the DEMUX separates the signals?",
    o: [
        "All signals are deleted",
        "Individual channels reach their respective receivers",
        "The fiber stops working",
        "The signals become sound"
    ],
    a: 1
}

];


/* =====================================
   4. QUIZ DISPLAY FUNCTION
===================================== */

function renderQuiz(containerId, data, prefix) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    data.forEach((question, index) => {

        const card = document.createElement("div");
        card.className = "question-card";
        card.dataset.question = prefix + index;

        let html = `
            <p class="question-title">
                Q${index + 1}. ${question.q}
            </p>
        `;

        question.o.forEach((option, optionIndex) => {

            const letter = String.fromCharCode(65 + optionIndex);

            html += `
                <label class="option-label">
                    <input
                        type="radio"
                        name="${prefix}${index}"
                        value="${optionIndex}"
                    >
                    ${letter}. ${option}
                </label>
            `;
        });

        card.innerHTML = html;
        container.appendChild(card);
    });
}


/* =====================================
   5. QUIZ CHECKING FUNCTION
===================================== */

function gradeQuiz(data, prefix, resultId) {

    let score = 0;
    let unanswered = 0;

    data.forEach((question, index) => {

        const card = document.querySelector(
            `[data-question="${prefix}${index}"]`
        );

        const selected = card.querySelector(
            `input[name="${prefix}${index}"]:checked`
        );

        card.classList.remove(
            "correct-answer",
            "wrong-answer"
        );

        if (!selected) {
            unanswered++;
            return;
        }

        if (Number(selected.value) === question.a) {
            score++;
            card.classList.add("correct-answer");
        } else {
            card.classList.add("wrong-answer");
        }
    });

    const result = document.getElementById(resultId);

    if (unanswered > 0) {

        result.textContent =
            `Please answer all questions. ${unanswered} question(s) remaining.`;

        result.style.color = "#ad6826";

    } else {

        result.textContent =
            `Your Score: ${score}/${data.length} | ` +
            `${Math.round(score / data.length * 100)}%`;

        result.style.color =
            score >= 8 ? "#287d59" : "#ad6826";
    }
}


/* =====================================
   6. RESET QUIZ
===================================== */

function resetQuiz(data, prefix, resultId) {

    data.forEach((question, index) => {

        const card = document.querySelector(
            `[data-question="${prefix}${index}"]`
        );

        card.querySelectorAll("input").forEach(input => {
            input.checked = false;
        });

        card.classList.remove(
            "correct-answer",
            "wrong-answer"
        );
    });

    document.getElementById(resultId).textContent = "";
}


/* INITIALIZE BOTH QUIZZES */

renderQuiz("pretestQuestions", pretestData, "pre");
renderQuiz("posttestQuestions", posttestData, "post");

document.getElementById("submitPretest").addEventListener(
    "click",
    () => gradeQuiz(pretestData, "pre", "pretestResult")
);

document.getElementById("resetPretest").addEventListener(
    "click",
    () => resetQuiz(pretestData, "pre", "pretestResult")
);

document.getElementById("submitPosttest").addEventListener(
    "click",
    () => gradeQuiz(posttestData, "post", "posttestResult")
);

document.getElementById("resetPosttest").addEventListener(
    "click",
    () => resetQuiz(posttestData, "post", "posttestResult")
);


/* =====================================
   7. WDM SIMULATION
===================================== */

const channelToggles = [
    ...document.querySelectorAll(".channel-toggle")
];

const muxButton = document.getElementById("muxButton");
const demuxButton = document.getElementById("demuxButton");

const muxBlock = document.querySelector(".mux-block");
const demuxBlock = document.querySelector(".demux-block");

const fiberTrack = document.querySelector(".fiber-track");

const statusPanel = document.getElementById("statusPanel");
const statusTitle = document.getElementById("statusTitle");
const statusMessage = document.getElementById("statusMessage");

const observationText = document.getElementById("observationText");
const outputCount = document.getElementById("outputCount");

const receiverCards = [
    ...document.querySelectorAll(".receiver-card")
];

const transmitterLamps = [
    ...document.querySelectorAll(".laser")
];

const inputLines = [
    ...document.querySelectorAll(".input-lines i")
];

const outputLines = [
    ...document.querySelectorAll(".output-lines i")
];

let muxCompleted = false;
let selectedAtMux = [];


/* GET ACTIVE CHANNELS */

function activeChannels() {

    return channelToggles
        .map((toggle, index) => toggle.checked ? index : -1)
        .filter(index => index >= 0);
}


/* ACTIVITY LOG */

function logActivity(message) {

    const log = document.getElementById("activityLog");

    const item = document.createElement("li");

    item.textContent = "● " + message;

    log.prepend(item);
}


/* STATUS MESSAGE */

function setStatus(type, title, message) {

    statusPanel.className = "status-panel";

    if (type) {
        statusPanel.classList.add(type);
    }

    statusTitle.textContent = title;
    statusMessage.textContent = message;
}


/* UPDATE TRANSMITTER SOURCES */

function updateSourceDisplay() {

    const active = activeChannels();

    transmitterLamps.forEach((lamp, index) => {

        lamp.style.opacity = active.includes(index) ? "1" : ".3";
    });

    inputLines.forEach((line, index) => {

        line.classList.toggle(
            "active",
            active.includes(index)
        );
    });

    if (active.length === 0) {

        setStatus(
            "error",
            "No Active Source",
            "Switch ON at least one optical transmitter."
        );

    } else if (!muxCompleted) {

        const wavelengths = active.map(
            i => (1550 + i * 2) + " nm"
        );

        setStatus(
            "",
            "System Ready",
            `${active.length} channel(s) selected: ${wavelengths.join(", ")}. Click Combine Using MUX.`
        );
    }
}


/* CLEAR RECEIVER OUTPUTS */

function clearOutputs() {

    receiverCards.forEach(card => {

        card.classList.remove("recovered");

        card.querySelector(
            ".receiver-state"
        ).textContent = "WAITING";
    });

    outputLines.forEach(line => {
        line.classList.remove("active");
    });

    outputCount.textContent = "0 / 3 channels recovered";
}


/* RESET INTERNAL EXPERIMENT STATE */

function invalidateRun() {

    muxCompleted = false;
    selectedAtMux = [];

    muxBlock.classList.remove("active");
    demuxBlock.classList.remove("active");

    fiberTrack.classList.remove("transmitting");

    demuxButton.disabled = true;

    clearOutputs();

    updateSourceDisplay();

    observationText.textContent =
        "Input selection changed. Run MUX again to transmit the selected channels.";
}


/* CHANNEL SWITCHES */

channelToggles.forEach(toggle => {

    toggle.addEventListener("change", () => {

        invalidateRun();

        logActivity(
            `Source selection updated. ${activeChannels().length} active channel(s).`
        );
    });
});


/* =====================================
   8. MULTIPLEXING OPERATION
===================================== */

muxButton.addEventListener("click", () => {

    const active = activeChannels();

    if (active.length === 0) {

        setStatus(
            "error",
            "MUX Operation Failed",
            "Turn ON at least one optical source."
        );

        logActivity("MUX operation failed: No active sources.");

        return;
    }

    selectedAtMux = [...active];

    muxCompleted = true;

    muxBlock.classList.add("active");

    demuxBlock.classList.remove("active");

    fiberTrack.classList.add("transmitting");

    demuxButton.disabled = false;

    clearOutputs();

    const wavelengths = active.map(
        i => (1550 + i * 2) + " nm"
    );

    setStatus(
        "success",
        "Multiplexing Successful!",
        `${active.length} wavelength channel(s) have been combined into one optical fiber. Signal transmission is in progress.`
    );

    observationText.textContent =
        `MUX Input: ${wavelengths.join(", ")}. All selected wavelength channels are travelling through a single optical fiber.`;

    logActivity(
        `MUX combined ${wavelengths.join(", ")} into one optical fiber.`
    );
});


/* =====================================
   9. DEMULTIPLEXING OPERATION
===================================== */

demuxButton.addEventListener("click", () => {

    if (!muxCompleted) {

        setStatus(
            "error",
            "MUX Step Required",
            "First combine the optical signals using MUX."
        );

        return;
    }

    if (
        activeChannels().join(",") !==
        selectedAtMux.join(",")
    ) {

        invalidateRun();

        setStatus(
            "error",
            "Input Changed",
            "Run MUX again before performing DEMUX."
        );

        return;
    }

    demuxBlock.classList.add("active");

    fiberTrack.classList.remove("transmitting");

    selectedAtMux.forEach(index => {

        receiverCards[index].classList.add("recovered");

        receiverCards[index].querySelector(
            ".receiver-state"
        ).textContent = "RECOVERED";

        outputLines[index].classList.add("active");
    });

    outputCount.textContent =
        `${selectedAtMux.length} / 3 channels recovered`;

    const wavelengths = selectedAtMux.map(
        i => (1550 + i * 2) + " nm"
    );

    setStatus(
        "success",
        "Demultiplexing Successful!",
        `The DEMUX has separated the composite signal. ${selectedAtMux.length} channel(s) have reached their corresponding receivers.`
    );

    observationText.textContent =
        `Recovered Outputs: ${wavelengths.join(", ")}. The output channels match the active input channels.`;

    logActivity(
        `DEMUX separated the signal. Recovered: ${wavelengths.join(", ")}.`
    );
});


/* =====================================
   10. SELECT ALL CHANNELS
===================================== */

document.getElementById("selectAll").addEventListener("click", () => {

    channelToggles.forEach(toggle => {
        toggle.checked = true;
    });

    invalidateRun();

    logActivity("All three optical sources switched ON.");
});


/* =====================================
   11. CLEAR ALL CHANNELS
===================================== */

document.getElementById("clearAll").addEventListener("click", () => {

    channelToggles.forEach(toggle => {
        toggle.checked = false;
    });

    invalidateRun();

    logActivity("All optical sources switched OFF.");
});


/* =====================================
   12. RESET SIMULATION
===================================== */

document.getElementById("resetSimulation").addEventListener("click", () => {

    channelToggles.forEach(toggle => {
        toggle.checked = true;
    });

    invalidateRun();

    document.getElementById("activityLog").innerHTML =
        "<li>● Experiment reset. All three sources are ON.</li>";

    observationText.textContent =
        "Experiment reset. Select channels and run MUX and DEMUX.";

    logActivity("Virtual laboratory reset successfully.");
});


/* =====================================
   13. CLEAR ACTIVITY LOG
===================================== */

document.getElementById("clearLog").addEventListener("click", () => {

    document.getElementById("activityLog").innerHTML =
        "<li>Activity log cleared.</li>";
});


/* INITIAL SIMULATION STATE */

updateSourceDisplay();


/* =====================================
   14. FEEDBACK FORM
===================================== */

document.getElementById("feedbackForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const rating = document.getElementById("rating").value;

        const feedback = document.getElementById(
            "feedbackText"
        ).value.trim();

        if (!rating || !feedback) {
            return;
        }

        document.getElementById("feedbackResult").textContent =
            "Thank you! Your feedback has been submitted successfully.";

        event.target.reset();
    }
);
