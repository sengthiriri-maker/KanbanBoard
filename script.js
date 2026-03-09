// 1. Variable Declarations
const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");
const toggleBtn = document.getElementById("toggleTheme");
const motivation = document.getElementById("motivation");
let cardCounter = 1;

// 2. Initialize Existing Elements
cards.forEach(addDragEvents);

lists.forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
});

// 3. Drag and Drop Functions
function addDragEvents(card) {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
}

function dragStart(e) {
    e.dataTransfer.setData("text/plain", this.id);
    this.classList.add("dragging"); // Visual cue for the card being moved
}

function dragEnd() {
    this.classList.remove("dragging");
}

function dragOver(e) {
    e.preventDefault(); // Necessary to allow a drop
}

function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over");
}

function dragLeave() {
    this.classList.remove("over");
}

function dragDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    
    // Ensure we drop into the .cards container inside the list
    const dropZone = this.querySelector(".cards");
    if (dropZone && card) {
        dropZone.appendChild(card);
    }
    this.classList.remove("over");
}

// 4. Card Creation Logic
function showInput(button) {
    // Prevent multiple inputs from appearing
    if (button.previousElementSibling?.tagName === "INPUT") return;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "card-input";
    input.placeholder = "Enter task...";

    button.parentNode.insertBefore(input, button);
    input.focus();

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && input.value.trim() !== "") {
            createNewCard(input.value, button);
            input.remove();
        }
    });

    input.addEventListener("blur", () => input.remove());
}

function createNewCard(text, button) {
    const newCard = document.createElement("div");
    newCard.className = "card";
    newCard.draggable = true;
    newCard.id = `card-${Date.now()}`; // Use timestamp for unique IDs

    newCard.innerHTML = `
        ${text}
        <span class="delete-btn">✖</span>
    `;

    addDragEvents(newCard);

    // Delete functionality
    newCard.querySelector(".delete-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        newCard.remove();
    });

    button.parentNode.querySelector(".cards").appendChild(newCard);
}

// 5. Motivation Quote Logic
if (motivation) {
    motivation.addEventListener("click", enableQuoteEdit);
}

function enableQuoteEdit() {
    const currentText = this.textContent;
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.className = "quote-input";

    this.replaceWith(input);
    input.focus();

    const save = () => {
        const newQuote = document.createElement("p");
        newQuote.id = "motivation";
        newQuote.className = "motivation fade-in";
        newQuote.textContent = input.value.trim() || "Stay focused!";
        input.replaceWith(newQuote);
        newQuote.addEventListener("click", enableQuoteEdit);
    };

    input.addEventListener("keypress", (e) => { if (e.key === "Enter") save(); });
    input.addEventListener("blur", save);
}

// 6. Theme Toggle
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    });
}




document.addEventListener("mousemove", function(e) {
    createStar(e.pageX, e.pageY);
});

function createStar(x, y) {
    const star = document.createElement("div");
    star.className = "star";
    
    // Position the star at the cursor
    // Subtracting a few pixels to center the star on the tip
    star.style.left = (x - 5) + "px";
    star.style.top = (y - 5) + "px";
    
    // Optional: Randomize size slightly for a "bling" feel
    const size = Math.random() * 10 + 5;
    star.style.width = size + "px";
    star.style.height = size + "px";

    document.body.appendChild(star);

    // Remove the element after the animation finishes to keep the DOM clean
    setTimeout(() => {
        star.remove();
    }, 800);
}



const boardData = {
inProgress: [
    {
    id: "task-1",
    title: "Design Homepage",
      coverImage: "https://i.pinimg.com/originals/your-image-link.jpg" // Use the direct link, not the blob!
    }
]
};