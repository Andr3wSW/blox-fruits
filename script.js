document.addEventListener('DOMContentLoaded', () => {
    const items = [
        // Populate this array with the complete lists of obtainable Blox Fruits items
    ];

    const itemDatabase = new Map();
    items.forEach(item => {
        itemDatabase.set(item.id, item);
    });

    const categories = ['all', 'fighting_styles', 'swords', 'guns', 'races', 'accessories'];
    let currentCategory = 'all';

    function renderItems() {
        const itemsContainer = document.getElementById('items');
        itemsContainer.innerHTML = '';
        const categoryItems = currentCategory === 'all' ? items : items.filter(item => item.category === currentCategory);
        categoryItems.forEach(item => {
            const itemCard = document.createElement('div');
            itemCard.classList.add('item-card', item.completed ? 'completed' : '', item.mastered ? 'mastered' : '');
            itemCard.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <input type="checkbox" id="item-${item.id}" ${item.completed ? 'checked' : ''}>
                <label for="item-${item.id}">Obtained</label>
                <input type="checkbox" id="item-${item.id}-mastered" ${item.mastered ? 'checked' : ''} ${!item.completed ? 'disabled' : ''}>
                <label for="item-${item.id}-mastered">Mastered</label>
            `;
            itemsContainer.appendChild(itemCard);
            const obtainedCheckbox = itemCard.querySelector(`#item-${item.id}`);
            const masteredCheckbox = itemCard.querySelector(`#item-${item.id}-mastered`);
            obtainedCheckbox.addEventListener('change', () => {
                item.completed = obtainedCheckbox.checked;
                item.mastered = masteredCheckbox.checked;
                updateProgress();
                saveProgress();
            });
            masteredCheckbox.addEventListener('change', () => {
                item.mastered = masteredCheckbox.checked;
                updateProgress();
                saveProgress();
            });
        });
    }

    function updateProgress() {
        const completed = Array.from(itemDatabase.values()).filter(item => item.completed).length;
        const total = itemDatabase.size;
        const remaining = total - completed;
        const percentage = Math.round((completed / total) * 100);
        document.getElementById('progress-percentage').textContent = `${percentage}%`;
        document.getElementById('progress-completed').textContent = `${completed} / ${total} Requirements Completed`;
        document.getElementById('progress-remaining').textContent = `${remaining} Remaining`;
        updateCategoryProgress();
    }

    function updateCategoryProgress() {
        const categoryProgress = {};
        categories.forEach(category => {
            categoryProgress[category] = {
                completed: Array.from(itemDatabase.values()).filter(item => item.category === category && item.completed).length,
                total: Array.from(itemDatabase.values()).filter(item => item.category === category).length
            };
        });
        categories.forEach(category => {
            const completed = categoryProgress[category].completed;
            const total = categoryProgress[category].total;
            const percentage = Math.round((completed / total) * 100);
            const categoryElement = document.querySelector(`nav ul li a[data-category="${category}"]`);
            categoryElement.nextElementSibling.textContent = `${percentage}%`;
        });
    }

    function saveProgress() {
        localStorage.setItem('itemDatabase', JSON.stringify(Array.from(itemDatabase.values())));
        localStorage.setItem('currentCategory', currentCategory);
    }

    function loadProgress() {
        const savedItems = localStorage.getItem('itemDatabase');
        if (savedItems) {
            items = JSON.parse(savedItems);
            items.forEach(item => {
                itemDatabase.set(item.id, item);
            });
        }
        const savedCategory = localStorage.getItem('currentCategory');
        if (savedCategory) {
            currentCategory = savedCategory;
        }
    }

    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            currentCategory = event.target.getAttribute('data-category');
            renderItems();
        });
    });

    document.getElementById('search').addEventListener('input', () => {
        const searchQuery = document.getElementById('search').value.toLowerCase();
        const categoryItems = currentCategory === 'all' ? items : items.filter(item => item.category === currentCategory);
        const filteredItems = categoryItems.filter(item => item.name.toLowerCase().includes(searchQuery));
        renderItems(filteredItems);
    });

    document.getElementById('reset-progress').addEventListener('click', () => {
        items.forEach(item => {
            item.completed = false;
            item.mastered = false;
        });
        updateProgress();
        saveProgress();
    });

    document.getElementById('export-progress').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(Array.from(itemDatabase.values()))], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'blox_fruits_checklist.json';
        a.click();
        URL.revokeObjectURL(url);
    });

    document.getElementById('import-progress').addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.addEventListener('change', () => {
            const file = input.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const savedItems = JSON.parse(event.target.result);
                    items = savedItems;
                    items.forEach(item => {
                        itemDatabase.set(item.id, item);
                    });
                    currentCategory = 'all';
                    updateProgress();
                    renderItems();
                };
                reader.readAsText(file);
            }
        });
        input.click();
    });

    loadProgress();
    renderItems();
    updateProgress();
});
