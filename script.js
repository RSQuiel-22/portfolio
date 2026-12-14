
// =========================================================
// NAVIGATION ACTIVE BUTTON
// =========================================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav li");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
            currentSection = section.id;
        }
    });

    navItems.forEach(item => {
        const link = item.querySelector("a");

        item.classList.toggle(
            "active",
            link?.getAttribute("href") === `#${currentSection}`
        );
    });
});


// =========================================================
// SMOOTH NAVIGATION
// =========================================================

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        target?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});


// =========================================================
// PROFILE PICTURE EFFECT
// =========================================================

const profile = document.querySelector("#Home .image-container");

profile?.addEventListener("click", () => {
    profile.classList.toggle("picture-active");
});


// =========================================================
// QUIZ & EXAM IMAGE PREVIEW MODAL
// =========================================================

const previewLinks = document.querySelectorAll(
    "#Quiz .quiz-box .quiz-image-link, #Exam .exam-image-link"
);

const modal = document.createElement("div");

modal.className = "image-modal";

modal.innerHTML = `
    <div class="image-modal-content">
        <button class="close" type="button"
                aria-label="Close image preview">&times;</button>
        <img src="" alt="Image Preview">
    </div>
`;

document.body.appendChild(modal);

const modalImage = modal.querySelector("img");
const closeButton = modal.querySelector(".close");

function openImagePreview(image) {
    modalImage.src = image.src;
    modalImage.alt = image.alt || "Image Preview";

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeImagePreview() {
    modal.classList.remove("show");
    modalImage.src = "";
    document.body.style.overflow = "";
}

previewLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const image = link.querySelector("img");

        if (image) {
            openImagePreview(image);
        }
    });
});

closeButton.addEventListener("click", closeImagePreview);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeImagePreview();
    }
});




// =========================================================
// ONE FOUR-PAGE FINAL PROJECT FLIPBOOK
// =========================================================

const flipbookModal = document.getElementById("projectFlipbookModal");
const openFlipbookButton = document.getElementById("openProjectFlipbook");
const closeFlipbookButton = document.getElementById("closeProjectFlipbook");

const flipbook = document.getElementById("projectFlipbook");
const flipPrevButton = document.getElementById("flipPrev");
const flipNextButton = document.getElementById("flipNext");
const flipPageStatus = document.getElementById("flipPageStatus");

const flipbookSheets = flipbook
    ? Array.from(flipbook.querySelectorAll(".flipbook-sheet"))
    : [];

const totalFlipPages = flipbookSheets.length;

let currentFlipPage = 1;


// Update the page positions and controls
function updateFlipbook() {

    flipbookSheets.forEach((sheet, index) => {

        const turned = index < currentFlipPage - 1;

        sheet.classList.toggle("turned", turned);

        // Turned sheets move behind the remaining pages.
        sheet.style.zIndex = turned
            ? index + 1
            : totalFlipPages - index + 1;
    });

    flipPrevButton.disabled = currentFlipPage === 1;
    flipNextButton.disabled = currentFlipPage === totalFlipPages;

    flipPageStatus.textContent =
        `Page ${currentFlipPage} of ${totalFlipPages}`;
}


// Open
function openFlipbook() {

    currentFlipPage = 1;
    updateFlipbook();

    flipbookModal.classList.add("show");
    flipbookModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeFlipbookButton.focus();
}


// Close
function closeFlipbook() {

    flipbookModal.classList.remove("show");
    flipbookModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    currentFlipPage = 1;
    updateFlipbook();

    openFlipbookButton.focus();
}


// Next page
function turnToNextPage() {

    if (currentFlipPage < totalFlipPages) {
        currentFlipPage++;
        updateFlipbook();
    }
}


// Previous page
function turnToPreviousPage() {

    if (currentFlipPage > 1) {
        currentFlipPage--;
        updateFlipbook();
    }
}


// Button events
openFlipbookButton?.addEventListener("click", openFlipbook);
closeFlipbookButton?.addEventListener("click", closeFlipbook);

flipNextButton?.addEventListener("click", turnToNextPage);
flipPrevButton?.addEventListener("click", turnToPreviousPage);


// Click the book to turn pages
flipbook?.addEventListener("click", event => {

    if (event.target.closest("button")) return;

    if (currentFlipPage < totalFlipPages) {
        turnToNextPage();
    } else {
        turnToPreviousPage();
    }
});


// Click outside to close
flipbookModal?.addEventListener("click", event => {

    if (event.target === flipbookModal) {
        closeFlipbook();
    }
});


// Keyboard controls
document.addEventListener("keydown", event => {

    if (modal.classList.contains("show") && event.key === "Escape") {
        closeImagePreview();
    }

    if (flipbookModal?.classList.contains("show")) {

        if (event.key === "Escape") {
            closeFlipbook();
        }

        if (event.key === "ArrowRight") {
            turnToNextPage();
        }

        if (event.key === "ArrowLeft") {
            turnToPreviousPage();
        }
    }
});


// Initialize
updateFlipbook();