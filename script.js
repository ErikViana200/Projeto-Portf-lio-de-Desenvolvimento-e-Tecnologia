
const windows = document.querySelectorAll(".window");

const taskbarApps = document.getElementById("taskbar-apps");
const startButton = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");

let highestZ = 10;

/* NOMES DAS JANELAS */

const windowNames = {
    about: "Sobre mim",
    projects: "Projetos",
    skills: "Habilidades",
    terminal: "Terminal",
    contact: "Contato"
};

/* ATUALIZAR CAMADA DA JANELA */

function bringToFront(win) {
    highestZ++;
    win.style.zIndex = highestZ;
}

/* ABRIR JANELA */

function openWindow(id) {
    const win = document.getElementById(id);

    if (!win) return;

    win.classList.add("active");
    win.dataset.minimized = "false";

    bringToFront(win);
    updateTaskbar();

    if (id === "terminal") {
        setTimeout(() => {
            document.getElementById("terminal-input")?.focus();
        }, 100);
    }
}

/* FECHAR JANELA */

function closeWindow(win) {
    win.classList.remove("active");
    win.dataset.minimized = "false";

    updateTaskbar();
}

/* MINIMIZAR JANELA */

function minimizeWindow(win) {
    win.classList.remove("active");
    win.dataset.minimized = "true";

    updateTaskbar();
}

/* RESTAURAR JANELA */

function restoreWindow(win) {
    win.classList.add("active");
    win.dataset.minimized = "false";

    bringToFront(win);
    updateTaskbar();
}

/* BOTÕES DE ABERTURA */

document.querySelectorAll("[data-open]").forEach(button => {

    button.addEventListener("click", event => {

        event.stopPropagation();

        const id = button.dataset.open;

        openWindow(id);

        startMenu.classList.remove("show");

    });

});

/* BOTÕES DE FECHAR */

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        const win = button.closest(".window");

        closeWindow(win);

    });

});

/* BOTÕES DE MINIMIZAR */

document.querySelectorAll("[data-minimize]").forEach(button => {

    button.addEventListener("click", () => {

        const win = button.closest(".window");

        minimizeWindow(win);

    });

});

/* ATUALIZAR BARRA DE TAREFAS */

function updateTaskbar() {

    taskbarApps.innerHTML = "";

    windows.forEach(win => {

        if (!win.classList.contains("active") &&
            win.dataset.minimized !== "true") {
            return;
        }

        const id = win.id;

        const button = document.createElement("button");

        button.className = "taskbar-app";

        if (win.classList.contains("active")) {
            button.classList.add("selected");
        }

        button.textContent = windowNames[id] || id;

        button.addEventListener("click", () => {

            if (win.classList.contains("active")) {
                minimizeWindow(win);
            } else {
                restoreWindow(win);
            }

        });

        taskbarApps.appendChild(button);

    });

}

/* MENU INICIAR */

startButton.addEventListener("click", event => {

    event.stopPropagation();

    startMenu.classList.toggle("show");

});

document.addEventListener("click", event => {

    if (
        !startMenu.contains(event.target) &&
        !startButton.contains(event.target)
    ) {
        startMenu.classList.remove("show");
    }

});

/* TRAZER JANELA PARA FRENTE */

windows.forEach(win => {

    win.addEventListener("pointerdown", () => {
        bringToFront(win);
    });

});

/* MOVIMENTAR JANELAS */

windows.forEach(win => {

    const header = win.querySelector(".window-header");

    if (!header) return;

    let dragging = false;

    let startX = 0;
    let startY = 0;

    let initialLeft = 0;
    let initialTop = 0;

    header.addEventListener("pointerdown", event => {

        if (event.target.closest("button")) return;

        if (event.pointerType === "touch") return;

        dragging = true;

        const rect = win.getBoundingClientRect();

        startX = event.clientX;
        startY = event.clientY;

        initialLeft = rect.left;
        initialTop = rect.top;

        win.style.left = `${rect.left}px`;
        win.style.top = `${rect.top}px`;
        win.style.transform = "none";

        header.setPointerCapture(event.pointerId);

        event.preventDefault();

    });

    header.addEventListener("pointermove", event => {

        if (!dragging) return;

        const newLeft = initialLeft + event.clientX - startX;
        const newTop = initialTop + event.clientY - startY;

        const maxLeft = window.innerWidth - win.offsetWidth;
        const maxTop = window.innerHeight - win.offsetHeight - 55;

        win.style.left = `${Math.max(0, Math.min(newLeft, maxLeft))}px`;
        win.style.top = `${Math.max(55, Math.min(newTop, maxTop))}px`;

    });

    function stopDragging() {
        dragging = false;
    }

    header.addEventListener("pointerup", stopDragging);
    header.addEventListener("pointercancel", stopDragging);

});

/* RELÓGIO */

function updateClock() {

    const now = new Date();

    const clock = document.getElementById("clock");
    const date = document.getElementById("date");

    clock.textContent = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    date.textContent = now.toLocaleDateString("pt-BR");

}

updateClock();

setInterval(updateClock, 1000);

/* TERMINAL */

const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

const commands = {

    help: `
        <p>Comandos disponíveis:</p>
        <p><span>help</span> - Lista os comandos</p>
        <p><span>about</span> - Sobre mim</p>
        <p><span>projects</span> - Meus projetos</p>
        <p><span>skills</span> - Minhas habilidades</p>
        <p><span>contact</span> - Contato</p>
        <p><span>date</span> - Data atual</p>
        <p><span>whoami</span> - Identificação</p>
        <p><span>clear</span> - Limpar terminal</p>
    `,

    about: `
        <p>Erik Augusto Viana Henrique.</p>
        <p>Técnico em Informática e estudante de ADS.</p>
    `,

    projects: `
        <p>Projeto atual: Erik.OS.</p>
        <p>Novos projetos em desenvolvimento.</p>
    `,

    skills: `
        <p>HTML, CSS, JavaScript e suporte técnico.</p>
        <p>Em constante aprendizado.</p>
    `,

    contact: `
        <p>Utilize a janela de contato para encontrar meus links.</p>
    `,

    whoami: `
        <p>visitor@erik-os</p>
        <p>Bem-vindo ao meu portfólio!</p>
    `,

    date: `
        <p>${new Date().toLocaleString("pt-BR")}</p>
    `

};

terminalForm.addEventListener("submit", event => {

    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (!command) return;

    const commandLine = document.createElement("p");

    commandLine.textContent = `visitor@erik-os:~$ ${command}`;

    terminalOutput.appendChild(commandLine);

    if (command === "clear") {

        terminalOutput.innerHTML = "";

    } else if (command === "terminal") {

        terminalOutput.innerHTML += "<p>Você já está no terminal.</p>";

    } else if (commands[command]) {

        terminalOutput.innerHTML += commands[command];

    } else {

        terminalOutput.innerHTML +=
            `<p>Comando não encontrado: ${command}. Digite help.</p>`;

    }

    terminalInput.value = "";

    terminalOutput.scrollTop = terminalOutput.scrollHeight;

});

/* INICIALIZAÇÃO */

windows.forEach(win => {
    win.dataset.minimized = "false";
});

updateTaskbar();

console.log("Erik.OS iniciado com sucesso!");
