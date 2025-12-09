// js/learn.js

document.addEventListener('DOMContentLoaded', () => {
    const moduleGrid = document.getElementById('moduleGrid');
    const moduleSearch = document.getElementById('moduleSearch');
    const noResultsMessage = document.getElementById('no-results');

    const moduleModal = document.getElementById('moduleModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalContent = document.getElementById('modalContent');
    const modalQuizLink = document.getElementById('modalQuizLink');
    const closeButton = document.querySelector('.modal .close-button');

    let currentModules = []; // Store the currently displayed modules

    // Function to render modules
    const renderModules = (modulesToRender) => {
        moduleGrid.innerHTML = ''; // Clear existing modules
        currentModules = modulesToRender; // Update current modules list

        if (modulesToRender.length === 0) {
            noResultsMessage.style.display = 'block';
            return;
        } else {
            noResultsMessage.style.display = 'none';
        }

        modulesToRender.forEach(module => {
            const moduleCard = document.createElement('div');
            moduleCard.classList.add('module-card');
            moduleCard.setAttribute('data-id', module.id); // Store ID for click handling

            moduleCard.innerHTML = `
                <img src="${module.image}" alt="${module.title}" class="module-card-image">
                <div class="module-card-content">
                    <h3>${module.title}</h3>
                    <p>${module.shortDescription}</p>
                </div>
            `;
            moduleGrid.appendChild(moduleCard);
        });
    };

    // Function to filter modules based on search input
    const filterModules = (searchTerm) => {
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const filtered = learningModules.filter(module =>
            module.title.toLowerCase().includes(lowerCaseSearchTerm) ||
            module.shortDescription.toLowerCase().includes(lowerCaseSearchTerm) ||
            module.tags.some(tag => tag.toLowerCase().includes(lowerCaseSearchTerm))
        );
        renderModules(filtered);
    };

    // Event listener for search input with debouncing
    let debounceTimer;
    if (moduleSearch) {
        moduleSearch.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                filterModules(moduleSearch.value);
            }, 300); // 300ms debounce
        });
    }

    // Initial render of all modules
    if (learningModules && moduleGrid) {
        renderModules(learningModules);
    }

    // --- Modal Logic ---
    // Event delegation for opening modal when clicking on a module card
    if (moduleGrid) {
        moduleGrid.addEventListener('click', (event) => {
            const card = event.target.closest('.module-card');
            if (card) {
                const moduleId = card.getAttribute('data-id');
                const module = learningModules.find(m => m.id === moduleId);

                if (module) {
                    modalTitle.textContent = module.title;
                    modalImage.src = module.image;
                    modalImage.alt = module.title;
                    modalDescription.innerHTML = `<p>${module.shortDescription}</p>`;
                    modalContent.innerHTML = module.fullContent;

                    if (module.quizId) {
                        modalQuizLink.href = `quiz.html?quizId=${module.quizId}`;
                        modalQuizLink.style.display = 'inline-block';
                    } else {
                        modalQuizLink.style.display = 'none';
                    }

                    moduleModal.style.display = 'block';
                    document.body.classList.add('no-scroll'); // Prevent scrolling body
                }
            }
        });
    }

    // Close modal functions
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            moduleModal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        });
    }

    // Close modal if user clicks outside of it
    if (moduleModal) {
        window.addEventListener('click', (event) => {
            if (event.target === moduleModal) {
                moduleModal.style.display = 'none';
                document.body.classList.remove('no-scroll');
            }
        });
    }
});