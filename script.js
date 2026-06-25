// The diary's table of contents. Titles are short versions of each entry's heading.
const DAYS = [
    { day: 1, title: "Introduction to Programming Concepts and MVC Architecture", date: "25 June", img: null },
    { day: 2, title: "Python Execution Model & Memory Management", date: "", img: null },
    { day: 3, title: "Hashing, Reference Copy & Data Modeling", date: "27 June", img: "m-day03-hashing.jpg" },
    { day: 4, title: "Python Memory, Main Function, Loops, and Chess Board Pattern", date: "", img: "m-day04-chess_board.jpg" },
    { day: 5, title: "Operators, Conditional Statements & Problem Solving", date: "30 June", img: null },
    { day: 6, title: "Functions, Debugging & Memory Representation", date: "1 July", img: null },
    { day: 7, title: "Recursion, Searching, Sorting and Filtering", date: "3 July", img: "m-day07-recrusion.jpg" },
    { day: 8, title: "Object Oriented Programming (OOPs)", date: "4 July", img: null },
    { day: 9, title: "Functions in Classes & Circular Doubly Linked List", date: "5 July", img: null },
    { day: 10, title: "Strings, String Formatting, and Toll Plaza Queue", date: "", img: null },
    { day: 11, title: "File Handling, JSON, and Working with APIs", date: "", img: null },
    { day: 12, title: "User Class, Password Hashing, and Introduction to MongoDB", date: "", img: null },
    { day: 13, title: "MongoDB Retrieve and Update, and Introduction to Streamlit", date: "", img: null },
    { day: 14, title: "Chat-Based Task Manager using Streamlit and MongoDB", date: "", img: null },
    { day: 15, title: "OpenAI Function Calling and the AI-Powered Agentic Task Assistant", date: "", img: "m-day15-day15-agentic-chat.png" },
    { day: 16, title: "Functional Programming, Generators, and Decorators", date: "", img: "m-day16-day16-lambda-functions.png" },
    { day: 17, title: "Lists, Sets, Dictionaries, and Queue", date: "", img: "m-day17-day17-list-operations.png" },
    { day: 18, title: "Regular Expressions and a Multi-Page Agentic AI Dashboard", date: "", img: "m-day18-day18-final-application.png" },
    { day: 19, title: "ElevenLabs Voice Agent Integration", date: "", img: "m-day19-day19-customer-support.png" },
    { day: 20, title: "Delegate AI: Project Foundation and Contact Management", date: "", img: null },
    { day: 21, title: "DelegatAI: Task Delegation Agent and Project Setup", date: "", img: null },
    { day: 22, title: "DelegatAI: Multi-Page Navigation and Agentic Task Saving", date: "", img: null },
    { day: 23, title: "DelegatAI: ElevenLabs Outbound Calls & Status Dashboard", date: "", img: null },
    { day: 24, title: "Delegate AI: Web Search APIs & Web Scraping", date: "", img: null },
    { day: 25, title: "DelegatAI: Platform Enhancement & Automation", date: "", img: null },
    { day: 26, title: "Python Microservices with Flask & Google Cloud Firestore", date: "", img: null },
    { day: 27, title: "Introduction to Docker & Containerization", date: "", img: null },
    { day: 28, title: "Marine, phase 1: foundation and the contact agent", date: "", img: "d28-marine_architecture.png" },
    { day: 29, title: "Marine, phase 2: task delegation and AI calls", date: "", img: "d29-marine_call_flow.png" },
    { day: 30, title: "Marine, phase 3: transcripts, automation and insights", date: "", img: "d30-marine_concept.png" },
];

const CHAPTERS = [
    {
        cls: "ch1", from: 1, to: 11, title: "Python, properly",
        text: "The first eleven sessions rebuilt the basics from the inside out: how Python runs and stores things in memory, how functions and objects really behave, and classic data structures written by hand.",
    },
    {
        cls: "ch2", from: 12, to: 19, title: "Data meets AI",
        text: "Programs started remembering things in MongoDB, grew Streamlit interfaces, handed decisions to a language model through function calling, and finally learned to speak with an ElevenLabs voice agent.",
    },
    {
        cls: "ch3", from: 20, to: 27, title: "Delegate AI",
        text: "The first capstone: an assistant that manages contacts and tasks, places outbound calls, searches the web, and then the move towards services with Flask, Firestore and Docker.",
    },
    {
        cls: "ch4", from: 28, to: 30, title: "Marine",
        text: "My own project, built in three phases: an AI-assisted delegation workspace that turns a sentence into a task, calls the assignee, reads the conversation and follows up only with consent.",
    },
];

const container = document.getElementById("chapters");

CHAPTERS.forEach((ch) => {
    const days = DAYS.filter((d) => d.day >= ch.from && d.day <= ch.to);
    const first = days.find((d) => d.img);
    const section = document.createElement("section");
    section.className = `chapter ${ch.cls}`;
    section.setAttribute("aria-labelledby", `${ch.cls}-title`);
    section.innerHTML = `
        <div class="chapter-inner">
            <div class="chapter-side reveal-group">
                <h2 id="${ch.cls}-title">${ch.title}</h2>
                <p class="chapter-text">${ch.text}</p>
                ${first ? `<figure class="preview">
                    <img src="assets/images/${first.img}" alt="Screenshot from day ${first.day}: ${first.title}" width="1200" height="800" loading="lazy">
                    <figcaption>Day ${first.day}: ${first.title}</figcaption>
                </figure>` : ""}
            </div>
            <ol class="day-list reveal-group" aria-label="${ch.title}: days ${ch.from} to ${ch.to}">
                ${days.map((d) => `
                <li>
                    <a href="diary/day${d.day}.html" data-img="${d.img || ""}" data-day="${d.day}" data-title="${d.title}">
                        <span class="d-num">Day ${d.day}</span>
                        <span class="d-title">${d.title}</span>
                        <span class="d-date">${d.date}</span>
                    </a>
                </li>`).join("")}
            </ol>
        </div>`;
    container.appendChild(section);

    // The live part: pointing at a day shows a screenshot from that entry.
    const img = section.querySelector(".preview img");
    const cap = section.querySelector(".preview figcaption");
    section.querySelectorAll(".day-list a").forEach((link) => {
        if (!img || !link.dataset.img) return;
        const show = () => {
            if (img.dataset.current === link.dataset.img) return;
            img.dataset.current = link.dataset.img;
            img.classList.add("swapping");
            setTimeout(() => {
                img.src = `assets/images/${link.dataset.img}`;
                img.alt = `Screenshot from day ${link.dataset.day}: ${link.dataset.title}`;
                cap.textContent = `Day ${link.dataset.day}: ${link.dataset.title}`;
                img.classList.remove("swapping");
            }, 140);
        };
        link.addEventListener("mouseenter", show);
        link.addEventListener("focus", show);
    });
});

// Entrances: each group's children rise in turn the first time they scroll into view.
const groups = document.querySelectorAll(".reveal-group, .shutter");
if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    groups.forEach((g) => io.observe(g));
} else {
    groups.forEach((g) => g.classList.add("in"));
}
