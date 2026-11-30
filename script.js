
document.addEventListener('DOMContentLoaded', () => {

    'use strict';

    // ==========================================
    // INITIALIZATION
    // ==========================================

    let items = window.BLOX_FRUITS_ITEMS || [];

    if (!items.length) {
        console.error('Blox Fruits database was not loaded.');
        return;
    }

    const STORAGE_KEY = 'bloxFruitsChecklist_v1';

    const categories = [
        'fighting_styles',
        'swords',
        'guns',
        'races',
        'accessories'
    ];

    const categoryNames = {
        fighting_styles: 'Fighting Styles',
        swords: 'Swords',
        guns: 'Guns',
        races: 'Races',
        accessories: 'Accessories'
    };

    const elements = {
        items: document.getElementById('items'),
        search: document.getElementById('search'),
        status: document.getElementById('status-filter'),
        sea: document.getElementById('sea-filter'),
        sort: document.getElementById('sort-filter'),
        percentage: document.getElementById('progress-percentage'),
        completed: document.getElementById('progress-completed'),
        remaining: document.getElementById('progress-remaining'),
        progressBar: document.getElementById('progress-bar'),
        categoryProgress: document.getElementById('category-progress'),
        resultsTitle: document.getElementById('results-title'),
        resultsCount: document.getElementById('results-count'),
        backToTop: document.getElementById('back-to-top')
    };

    let currentCategory = 'all';
    let searchQuery = '';

    // ==========================================
    // REQUIREMENTS
    // ==========================================

    function getRequirements(item) {

        if (['fighting_styles', 'swords', 'guns'].includes(item.category)) {
            return [
                { key: 'completed', label: 'Obtained' },
                { key: 'mastered', label: 'Mastered' }
            ];
        }

        if (item.category === 'races') {
            return [
                { key: 'completed', label: 'Obtained' },
                { key: 'v1', label: 'V1' },
                { key: 'v2', label: 'V2' },
                { key: 'v3', label: 'V3' },
                { key: 'v4', label: 'V4' }
            ];
        }

        if (item.category === 'accessories') {
            return [
                { key: 'completed', label: 'Obtained' }
            ];
        }

        return [];
    }

    function getItemProgress(item) {
        const requirements = getRequirements(item);

        const completed = requirements.filter(
            requirement => Boolean(item[requirement.key])
        ).length;

        return {
            completed,
            total: requirements.length,
            percentage: requirements.length
                ? completed / requirements.length * 100
                : 0,
            finished: completed === requirements.length
        };
    }

    function getOverallProgress(list = items) {

        let completed = 0;
        let total = 0;

        list.forEach(item => {
            const progress = getItemProgress(item);
            completed += progress.completed;
            total += progress.total;
        });

        return {
            completed,
            total,
            remaining: total - completed,
            percentage: total
                ? Math.round(completed / total * 100)
                : 0
        };
    }

    // ==========================================
    // PROGRESS DASHBOARD
    // ==========================================

    function updateProgress() {

        const progress = getOverallProgress();

        elements.percentage.textContent =
            `${progress.percentage}%`;

        elements.completed.textContent =
            `${progress.completed} / ${progress.total} Requirements Completed`;

        elements.remaining.textContent =
            `${progress.remaining} Remaining`;

        elements.progressBar.style.width =
            `${progress.percentage}%`;

        updateCategoryProgress();
    }

    function updateCategoryProgress() {

        elements.categoryProgress.innerHTML = '';

        categories.forEach(category => {

            const categoryItems = items.filter(
                item => item.category === category
            );

            const progress = getOverallProgress(categoryItems);

            const card = document.createElement('div');
            card.className = 'category-stat';

            const top = document.createElement('div');
            top.className = 'category-stat-top';

            const name = document.createElement('span');
            name.textContent = categoryNames[category];

            const percentage = document.createElement('span');
            percentage.textContent = `${progress.percentage}%`;

            top.append(name, percentage);

            const track = document.createElement('div');
            track.className = 'mini-track';

            const fill = document.createElement('div');
            fill.className = 'mini-fill';
            fill.style.width = `${progress.percentage}%`;

            track.appendChild(fill);

            const count = document.createElement('div');
            count.style.cssText =
                'margin-top:7px;color:#9aabbc;font-size:10px;';
            count.textContent =
                `${progress.completed}/${progress.total} requirements`;

            card.append(top, track, count);

            elements.categoryProgress.appendChild(card);
        });

        updateNavigationCounts();
    }

    function updateNavigationCounts() {

        const totalCount = items.length;

        const allCount = document.getElementById('count-all');

        if (allCount) {
            allCount.textContent = totalCount;
        }

        categories.forEach(category => {

            const count = document.getElementById(
                `count-${category}`
            );

            if (count) {
                count.textContent = items.filter(
                    item => item.category === category
                ).length;
            }
        });
    }

    // ==========================================
    // SAVING AND LOADING
    // ==========================================

    function saveProgress() {

        try {
            const progressData = items.map(item => ({
                id: item.id,
                completed: Boolean(item.completed),
                mastered: Boolean(item.mastered),
                v1: Boolean(item.v1),
                v2: Boolean(item.v2),
                v3: Boolean(item.v3),
                v4: Boolean(item.v4)
            }));

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progressData)
            );

        } catch (error) {
            console.error('Unable to save progress:', error);
        }
    }

    function loadProgress() {

        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return;

            const savedItems = JSON.parse(saved);

            if (!Array.isArray(savedItems)) return;

            const savedMap = new Map(
                savedItems
                    .filter(item => item && typeof item.id === 'string')
                    .map(item => [item.id, item])
            );

            items.forEach(item => {

                const savedItem = savedMap.get(item.id);

                if (!savedItem) return;

                item.completed = Boolean(savedItem.completed);
                item.mastered = Boolean(savedItem.mastered);
                item.v1 = Boolean(savedItem.v1);
                item.v2 = Boolean(savedItem.v2);
                item.v3 = Boolean(savedItem.v3);
                item.v4 = Boolean(savedItem.v4);

                // Repair any invalid imported or saved progression.
                if (item.mastered) item.completed = true;

                if (item.v4) item.v3 = true;
                if (item.v3) item.v2 = true;
                if (item.v2) item.v1 = true;
                if (item.v1) item.completed = true;

                if (!item.completed) {
                    item.mastered = false;
                    item.v1 = false;
                    item.v2 = false;
                    item.v3 = false;
                    item.v4 = false;
                }

            });

        } catch (error) {
            console.error('Unable to load saved progress:', error);
        }
    }

    // ==========================================
    // CHECKBOX INTERACTIONS
    // ==========================================

    function updateRequirement(item, key, checked) {

        item[key] = checked;

        if (item.category === 'races') {

            const stages = ['v1', 'v2', 'v3', 'v4'];

            if (key === 'completed' && !checked) {
                stages.forEach(stage => item[stage] = false);
            }

            if (stages.includes(key)) {

                const index = stages.indexOf(key);

                if (checked) {

                    item.completed = true;

                    // Automatically complete earlier stages.
                    for (let i = 0; i < index; i++) {
                        item[stages[i]] = true;
                    }

                } else {

                    // Clear this stage and all later stages.
                    for (let i = index; i < stages.length; i++) {
                        item[stages[i]] = false;
                    }
                }
            }
        }

        if (
            ['fighting_styles', 'swords', 'guns'].includes(item.category)
        ) {

            if (key === 'mastered' && checked) {
                item.completed = true;
            }

            if (key === 'completed' && !checked) {
                item.mastered = false;
            }
        }

        saveProgress();
        renderItems();
        updateProgress();
    }

    // ==========================================
    // ITEM CARD CREATION
    // ==========================================

    function createItemCard(item) {

        const progress = getItemProgress(item);

        const card = document.createElement('article');

        card.className = 'item-card';

        if (item.completed) {
            card.classList.add('completed');
        }

        if (progress.finished) {
            card.classList.add('fully-completed');
        }

        // Image
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'item-image-wrapper';

        const image = document.createElement('img');

        image.className = 'item-image';
        image.alt = item.name;
        image.loading = 'lazy';

        image.src = `assets/${item.image}.png`;

        image.onerror = () => {
            image.style.display = 'none';

            if (!imageWrapper.querySelector('.image-fallback')) {
                const fallback = document.createElement('div');
                fallback.className = 'image-fallback';
                fallback.textContent = item.name;
                imageWrapper.appendChild(fallback);
            }
        };

        imageWrapper.appendChild(image);

        // Name
        const name = document.createElement('h3');
        name.className = 'item-name';
        name.textContent = item.name;

        // Metadata
        const metadata = document.createElement('div');
        metadata.className = 'item-meta';

        const sea = document.createElement('span');
        sea.textContent = item.sea || 'Unknown Sea';

        const rarity = document.createElement('span');
        rarity.className = 'rarity';
        rarity.textContent =
            item.rarity && item.rarity !== 'Unspecified'
                ? item.rarity
                : '';

        metadata.append(sea, rarity);

        // Requirements
        const requirements = document.createElement('div');
        requirements.className = 'item-requirements';

        getRequirements(item).forEach(requirement => {

            const wrapper = document.createElement('div');
            wrapper.className = 'item-requirement';

            const checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.id = `${item.id}-${requirement.key}`;
            checkbox.checked = Boolean(item[requirement.key]);

            // Mastery requires obtaining.
            if (
                requirement.key === 'mastered' &&
                !item.completed
            ) {
                checkbox.disabled = true;
            }

            // Race progression must be sequential.
            if (item.category === 'races') {

                if (requirement.key === 'v1' && !item.completed) {
                    checkbox.disabled = true;
                }

                if (requirement.key === 'v2' && !item.v1) {
                    checkbox.disabled = true;
                }

                if (requirement.key === 'v3' && !item.v2) {
                    checkbox.disabled = true;
                }

                if (requirement.key === 'v4' && !item.v3) {
                    checkbox.disabled = true;
                }
            }

            const label = document.createElement('label');

            label.htmlFor = checkbox.id;
            label.textContent = requirement.label;

            checkbox.addEventListener('change', () => {
                updateRequirement(
                    item,
                    requirement.key,
                    checkbox.checked
                );
            });

            wrapper.append(checkbox, label);
            requirements.appendChild(wrapper);
        });

        card.append(
            imageWrapper,
            name,
            metadata,
            requirements
        );

        return card;
    }

    // ==========================================
    // FILTERING
    // ==========================================

    function matchesStatus(item) {

        const status = elements.status.value;

        const progress = getItemProgress(item);

        switch (status) {

            case 'incomplete':
                return !progress.finished;

            case 'obtained':
                return item.completed;

            case 'complete':
                return progress.finished;

            case 'mastered':
                return Boolean(item.mastered);

            case 'v1':
                return item.category === 'races' && item.v1;

            case 'v2':
                return item.category === 'races' && item.v2;

            case 'v3':
                return item.category === 'races' && item.v3;

            case 'v4':
                return item.category === 'races' && item.v4;

            default:
                return true;
        }
    }

    function matchesSea(item) {

        const selectedSea = elements.sea.value;

        if (selectedSea === 'all') return true;

        return item.sea === selectedSea;
    }

    function getFilteredItems() {

        let filtered = items.filter(item => {

            const matchesCategory =
                currentCategory === 'all' ||
                item.category === currentCategory;

            const matchesSearch =
                item.name.toLowerCase().includes(searchQuery);

            return (
                matchesCategory &&
                matchesSearch &&
                matchesStatus(item) &&
                matchesSea(item)
            );
        });

        const sort = elements.sort.value;

        if (sort === 'az') {
            filtered.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        if (sort === 'za') {
            filtered.sort((a, b) =>
                b.name.localeCompare(a.name)
            );
        }

        if (sort === 'incomplete') {
            filtered.sort((a, b) =>
                Number(getItemProgress(a).finished) -
                Number(getItemProgress(b).finished)
            );
        }

        if (sort === 'completed') {
            filtered.sort((a, b) =>
                Number(getItemProgress(b).finished) -
                Number(getItemProgress(a).finished)
            );
        }

        if (sort === 'rarity') {
            filtered.sort((a, b) =>
                a.rarity.localeCompare(b.rarity)
            );
        }

        return filtered;
    }

    // ==========================================
    // RENDERING
    // ==========================================

    function renderItems() {

        const filtered = getFilteredItems();

        elements.items.innerHTML = '';

        const fragment = document.createDocumentFragment();

        filtered.forEach(item => {
            fragment.appendChild(createItemCard(item));
        });

        elements.items.appendChild(fragment);

        const title = currentCategory === 'all'
            ? 'All Items'
            : categoryNames[currentCategory];

        elements.resultsTitle.textContent = title;

        elements.resultsCount.textContent =
            `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;

        if (filtered.length === 0) {

            const empty = document.createElement('div');

            empty.className = 'no-results';

            empty.textContent =
                'No items match your search or filters.';

            elements.items.appendChild(empty);
        }

        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.toggle(
                'active',
                tab.dataset.category === currentCategory
            );
        });
    }

    function refresh() {
        renderItems();
        updateProgress();
    }

    // ==========================================
    // CATEGORY NAVIGATION
    // ==========================================

    document.querySelectorAll('.category-tab').forEach(tab => {

        tab.addEventListener('click', () => {

            currentCategory = tab.dataset.category;

            refresh();
        });
    });

    // ==========================================
    // SEARCH AND FILTER EVENTS
    // ==========================================

    elements.search.addEventListener('input', () => {

        searchQuery = elements.search.value
            .trim()
            .toLowerCase();

        renderItems();
    });

    elements.status.addEventListener('change', renderItems);
    elements.sea.addEventListener('change', renderItems);
    elements.sort.addEventListener('change', renderItems);

    // ==========================================
    // RESET PROGRESS
    // ==========================================

    document.getElementById('reset-progress')
        .addEventListener('click', () => {

            const confirmed = confirm(
                'Are you sure you want to reset all Blox Fruits checklist progress? This cannot be undone.'
            );

            if (!confirmed) return;

            items.forEach(item => {

                item.completed = false;
                item.mastered = false;
                item.v1 = false;
                item.v2 = false;
                item.v3 = false;
                item.v4 = false;
            });

            saveProgress();
            refresh();
        });

    // ==========================================
    // EXPORT PROGRESS
    // ==========================================

    document.getElementById('export-progress')
        .addEventListener('click', () => {

            const data = {
                version: 1,
                exportedAt: new Date().toISOString(),
                progress: items.map(item => ({
                    id: item.id,
                    completed: Boolean(item.completed),
                    mastered: Boolean(item.mastered),
                    v1: Boolean(item.v1),
                    v2: Boolean(item.v2),
                    v3: Boolean(item.v3),
                    v4: Boolean(item.v4)
                }))
            };

            const blob = new Blob(
                [JSON.stringify(data, null, 2)],
                { type: 'application/json' }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = url;
            link.download = 'blox-fruits-progress.json';

            link.click();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
        });

    // ==========================================
    // IMPORT PROGRESS
    // ==========================================

    document.getElementById('import-progress')
        .addEventListener('click', () => {

            const input = document.createElement('input');

            input.type = 'file';
            input.accept = '.json,application/json';

            input.addEventListener('change', () => {

                const file = input.files[0];

                if (!file) return;

                const reader = new FileReader();

                reader.onload = event => {

                    try {

                        const imported = JSON.parse(event.target.result);

                        const importedProgress = Array.isArray(imported)
                            ? imported
                            : imported.progress;

                        if (!Array.isArray(importedProgress)) {
                            throw new Error('Invalid progress format.');
                        }

                        const validItems = importedProgress.filter(
                            entry =>
                                entry &&
                                typeof entry.id === 'string'
                        );

                        const importedMap = new Map(
                            validItems.map(entry => [entry.id, entry])
                        );

                        let matched = 0;

                        items.forEach(item => {

                            const saved = importedMap.get(item.id);

                            if (!saved) return;

                            item.completed = Boolean(saved.completed);
                            item.mastered = Boolean(saved.mastered);
                            item.v1 = Boolean(saved.v1);
                            item.v2 = Boolean(saved.v2);
                            item.v3 = Boolean(saved.v3);
                            item.v4 = Boolean(saved.v4);

                            // Enforce progression consistency.
                            if (item.mastered) item.completed = true;

                            if (item.v4) item.v3 = true;
                            if (item.v3) item.v2 = true;
                            if (item.v2) item.v1 = true;
                            if (item.v1) item.completed = true;

                            if (!item.completed) {
                                item.mastered = false;
                                item.v1 = false;
                                item.v2 = false;
                                item.v3 = false;
                                item.v4 = false;
                            }

                            matched++;
                        });

                        saveProgress();
                        refresh();

                        alert(
                            `Progress imported successfully!\n${matched} items matched.`
                        );

                    } catch (error) {

                        alert(
                            'Unable to import this file. Please select a valid Blox Fruits progress export.'
                        );

                        console.error(error);
                    }
                };

                reader.readAsText(file);
            });

            input.click();
        });

    // ==========================================
    // RANDOM STEERING WHEEL BACKGROUND
    // ==========================================

    function createWheels() {

        const background = document.getElementById(
            'wheel-background'
        );

        background.innerHTML = '';

        const wheelCount = window.innerWidth < 600 ? 9 : 17;

        const svg = `
            <svg viewBox="0 0 100 100"
                 xmlns="http://www.w3.org/2000/svg"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="5">

                <circle cx="50" cy="50" r="37"/>
                <circle cx="50" cy="50" r="8"/>

                <path d="M50 13 V42"/>
                <path d="M50 58 V87"/>
                <path d="M13 50 H42"/>
                <path d="M58 50 H87"/>

                <path d="M24 24 L44 44"/>
                <path d="M76 24 L56 44"/>
                <path d="M24 76 L44 56"/>
                <path d="M76 76 L56 56"/>

                <circle cx="50" cy="13" r="4"/>
                <circle cx="50" cy="87" r="4"/>
                <circle cx="13" cy="50" r="4"/>
                <circle cx="87" cy="50" r="4"/>
            </svg>
        `;

        for (let i = 0; i < wheelCount; i++) {

            const wheel = document.createElement('div');

            wheel.className = 'wheel';
            wheel.innerHTML = svg;

            const size = 65 + Math.random() * 155;
            const duration = 30 + Math.random() * 65;
            const direction = Math.random() > 0.5 ? 'normal' : 'reverse';

            wheel.style.width = `${size}px`;
            wheel.style.height = `${size}px`;

            wheel.style.left =
                `${Math.random() * 100}%`;

            wheel.style.top =
                `${Math.random() * 100}%`;

            wheel.style.animationDuration =
                `${duration}s`;

            wheel.style.animationDirection = direction;

            background.appendChild(wheel);
        }
    }

    // ==========================================
    // BACK TO TOP
    // ==========================================

    window.addEventListener('scroll', () => {

        elements.backToTop.classList.toggle(
            'visible',
            window.scrollY > 400
        );
    });

    elements.backToTop.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Regenerate background when screen size changes.
    let resizeTimeout;

    window.addEventListener('resize', () => {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(createWheels, 250);
    });

    // ==========================================
    // START WEBSITE
    // ==========================================

    loadProgress();
    createWheels();
    refresh();

    console.log(
        `Blox Fruits Checklist loaded: ${items.length} items.`
    );

});
