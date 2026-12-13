
const STORAGE_KEY = "bloxFruitsTracker_v1";

const defaultState = {
  items: {},
  goals: []
};

let state;

try {
  state = {
    ...defaultState,
    ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
  };
} catch {
  state = structuredClone(defaultState);
}

let activeCategory = "all";

const $ = id => document.getElementById(id);

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getItemState(item) {
  return state.items[item.name] || {};
}

function getTasks(item) {
  const itemState = getItemState(item);

  if (item.category === "Races") {
    return item.stages.map(stage => ({
      label: stage,
      done: !!itemState[stage]
    }));
  }

  const tasks = [{
    label: "Obtained",
    done: !!itemState.obtained
  }];

  if (item.mastery) {
    tasks.push({
      label: "Fully mastered",
      done: !!itemState.mastered
    });
  }

  return tasks;
}

function calculateProgress(items) {
  let total = 0;
  let completed = 0;

  items.forEach(item => {
    getTasks(item).forEach(task => {
      total++;
      if (task.done) completed++;
    });
  });

  return {
    total,
    completed,
    percent: total ? Math.round(completed / total * 100) : 0
  };
}

function updateProgress() {
  const overall = calculateProgress(BLOX_ITEMS);

  $("totalCompleted").textContent = overall.completed;
  $("totalTasks").textContent = overall.total;
  $("overallPercent").textContent = overall.percent + "%";
  $("progressLabel").textContent = overall.percent + "% Complete";
  $("overallBar").style.width = overall.percent + "%";

  const categories = [
    "Fighting Styles",
    "Swords",
    "Guns",
    "Accessories",
    "Races"
  ];

  $("categoryProgress").innerHTML = categories.map(category => {
    const items = BLOX_ITEMS.filter(i => i.category === category);
    const progress = calculateProgress(items);

    return `
      <div class="progress-category">
        <div>${category}</div>
        <strong>${progress.percent}%</strong>
        <div class="mini-track">
          <div class="mini-fill" style="width:${progress.percent}%"></div>
        </div>
        <div style="color:var(--muted);font-size:10px;margin-top:7px">
          ${progress.completed}/${progress.total} tasks
        </div>
      </div>
    `;
  }).join("");
}

function itemStatus(item) {
  const tasks = getTasks(item);
  const obtained = tasks[0]?.done;
  const mastered = item.mastery &&
    tasks.length > 1 && tasks[1].done;
  const complete = tasks.length > 0 &&
    tasks.every(task => task.done);

  return { obtained, mastered, complete };
}

function matchesFilters(item) {
  const search = $("searchInput").value.toLowerCase().trim();
  const rarity = $("rarityFilter").value;
  const status = $("statusFilter").value;

  if (activeCategory !== "all" &&
      item.category !== activeCategory) return false;

  if (rarity !== "all" && item.rarity !== rarity) return false;

  if (search &&
      !item.name.toLowerCase().includes(search) &&
      !item.category.toLowerCase().includes(search)) return false;

  const progress = itemStatus(item);

  if (status === "incomplete" && progress.obtained) return false;
  if (status === "obtained" && !progress.obtained) return false;
  if (status === "mastered" && !progress.mastered) return false;
  if (status === "complete" && !progress.complete) return false;

  return true;
}

function createImage(item) {
  const image = document.createElement("img");
  image.src = getItemImage(item.name);
  image.alt = item.name;
  image.loading = "lazy";

  image.onerror = () => {
    const fallback = document.createElement("span");
    fallback.className = "image-fallback";
    fallback.textContent = item.category === "Races" ? "🧬" :
      item.category === "Accessories" ? "🎩" :
      item.category === "Guns" ? "🔫" :
      item.category === "Swords" ? "⚔️" : "🥊";
    image.replaceWith(fallback);
  };

  return image;
}

function createCheck(item, task) {
  const label = document.createElement("label");
  label.className = "check-row" + (task.done ? " done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;

  checkbox.addEventListener("change", () => {
    if (!state.items[item.name]) {
      state.items[item.name] = {};
    }

    const key = item.category === "Races"
      ? task.label
      : task.label === "Obtained" ? "obtained" : "mastered";

    state.items[item.name][key] = checkbox.checked;

    save();
    render();
    showToast(`${item.name}: ${task.label} updated`);
  });

  const text = document.createElement("span");
  text.textContent = task.label;

  label.append(checkbox, text);
  return label;
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "item-card";

  const imageArea = document.createElement("div");
  imageArea.className = "item-image";
  imageArea.appendChild(createImage(item));

  const content = document.createElement("div");
  content.className = "item-content";

  const category = document.createElement("div");
  category.className = "item-category";
  category.textContent = item.category;

  const name = document.createElement("div");
  name.className = "item-name";
  name.textContent = item.name;

  const rarity = document.createElement("span");
  rarity.className = `rarity ${item.rarity}`;
  rarity.textContent = item.rarity;

  const description = document.createElement("p");
  description.className = "item-description";
  description.textContent = item.description || "";

  const checks = document.createElement("div");
  checks.className = "item-checks";

  getTasks(item).forEach(task => {
    checks.appendChild(createCheck(item, task));
  });

  content.append(category, name, rarity, description, checks);
  card.append(imageArea, content);

  return card;
}

function render() {
  const grid = $("itemsGrid");

  let items = BLOX_ITEMS.filter(matchesFilters);

  const sort = $("sortFilter").value;

  if (sort === "az") {
    items.sort((a,b) => a.name.localeCompare(b.name));
  } else if (sort === "za") {
    items.sort((a,b) => b.name.localeCompare(a.name));
  } else if (sort === "rarity") {
    const order = {
      Mythical: 5,
      Legendary: 4,
      Special: 3,
      Rare: 2,
      Uncommon: 1,
      Common: 0
    };

    items.sort((a,b) =>
      (order[b.rarity] || 0) - (order[a.rarity] || 0)
    );
  }

  grid.replaceChildren();

  items.forEach(item => {
    grid.appendChild(createCard(item));
  });

  $("resultCount").textContent =
    `${items.length} item${items.length === 1 ? "" : "s"}`;

  $("emptyState").classList.toggle("hidden", items.length !== 0);

  updateProgress();
  renderGoals();
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

// CATEGORY NAVIGATION
$("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab === button);
  });

  render();
});

// FILTERS
["searchInput", "rarityFilter", "statusFilter", "sortFilter"]
  .forEach(id => {
    $(id).addEventListener(
      id === "searchInput" ? "input" : "change",
      render
    );
  });

// PERSONAL GOALS
function renderGoals() {
  const list = $("goalsList");
  list.replaceChildren();

  state.goals.forEach((goal, index) => {
    const row = document.createElement("div");
    row.className = "goal-item" + (goal.done ? " done" : "");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = goal.done;

    checkbox.addEventListener("change", () => {
      state.goals[index].done = checkbox.checked;
      save();
      renderGoals();
    });

    const text = document.createElement("span");
    text.textContent = goal.text;

    label.append(checkbox, text);

    const remove = document.createElement("button");
    remove.className = "delete-goal";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete goal");

    remove.addEventListener("click", () => {
      state.goals.splice(index, 1);
      save();
      renderGoals();
    });

    row.append(label, remove);
    list.appendChild(row);
  });
}

$("goalForm").addEventListener("submit", event => {
  event.preventDefault();

  const text = $("goalInput").value.trim();
  if (!text) return;

  state.goals.push({ text, done: false });

  $("goalInput").value = "";
  save();
  renderGoals();
  showToast("Goal added!");
});

// EXPORT PROGRESS
$("exportBtn").addEventListener("click", () => {
  const backup = {
    exportedAt: new Date().toISOString(),
    progress: state
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "blox-fruits-progress.json";
  link.click();

  URL.revokeObjectURL(url);
  showToast("Progress exported!");
});

// RESET
$("resetBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "Are you sure you want to reset ALL your progress and personal goals? This cannot be undone."
  );

  if (!confirmed) return;

  state = structuredClone(defaultState);
  save();
  render();
  showToast("Progress reset.");
});

// INITIALIZE
render();
