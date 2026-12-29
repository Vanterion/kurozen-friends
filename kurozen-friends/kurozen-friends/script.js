(() => {
  const rawConfig = window.FRIENDS_CONFIG || {};
  const config = { friends: Array.isArray(rawConfig.friends) ? rawConfig.friends.filter(friend => friend && typeof friend === "object") : [] };
  const list = document.querySelector("#friend-list");
  const search = document.querySelector("#friend-search");
  const filters = document.querySelector("#filters");
  const empty = document.querySelector("#empty-state");
  const dialog = document.querySelector("#friend-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  let activeFilter = "all";

  const labels = { gaming: "Gaming", creative: "Creative", dev: "Developer" };
  const safe = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const safeImage = value => {
    if (typeof value !== "string" || !value.trim()) return "images/avatar-placeholder.svg";
    try {
      const url = new URL(value, window.location.origin);
      if (url.protocol !== "https:" && url.origin !== window.location.origin) return "images/avatar-placeholder.svg";
      if (url.protocol !== "https:" && url.protocol !== "http:") return "images/avatar-placeholder.svg";
      return url.href;
    } catch { return "images/avatar-placeholder.svg"; }
  };
  const friendTags = friend => Array.isArray(friend.tags) ? friend.tags.filter(tag => typeof tag === "string").slice(0, 12) : [];

  function render() {
    const query = search.value.trim().toLowerCase();
    const matches = config.friends.filter(friend => {
      const inCategory = activeFilter === "all" || friend.category === activeFilter;
      const searchable = [friend.name, friend.handle, friend.description, ...friendTags(friend)].map(value => String(value || "")).join(" ").toLowerCase();
      return inCategory && searchable.includes(query);
    });
    list.innerHTML = matches.map((friend, index) => {
      const originalIndex = config.friends.indexOf(friend) + 1;
      const tags = friendTags(friend).map(tag => `<span class="tag">${safe(tag)}</span>`).join("");
      return `<article class="friend-card" tabindex="0" role="button" aria-haspopup="dialog" aria-label="ดูข้อมูล ${safe(friend.name)}" data-index="${config.friends.indexOf(friend)}" style="animation-delay:${index * 90}ms">
        <div class="friend-image-wrap">
          <img class="friend-image" src="${safe(safeImage(friend.image))}" alt="รูปของ ${safe(friend.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/avatar-placeholder.svg'">
          <span class="image-index">FRIEND ${String(originalIndex).padStart(2, "0")}</span>
        </div>
        <div class="friend-info">
          <div class="friend-topline"><span class="friend-category">${safe(labels[friend.category] || "Friend")}</span><span class="friend-handle">${safe(friend.handle || "")}</span></div>
          <h3 class="friend-name">${safe(friend.name)}</h3>
          <p class="friend-description">${safe(friend.description || "")}</p>
          <div class="friend-bottom"><div class="tags">${tags}</div><span class="card-arrow" aria-hidden="true">↗</span></div>
        </div>
      </article>`;
    }).join("");
    empty.hidden = matches.length > 0;
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
    render();
  });
  search.addEventListener("input", render);

  function openFriend(index) {
    const friend = config.friends[index];
    if (!friend) return;
    dialogContent.innerHTML = `<div class="dialog-inner">
      <img src="${safe(friend.image || "images/avatar-placeholder.svg")}" alt="รูปของ ${safe(friend.name)}" onerror="this.onerror=null;this.src='images/avatar-placeholder.svg'">
      <p class="eyebrow">${safe(labels[friend.category] || "FRIEND")} ${safe(friend.handle || "")}</p>
      <h3 id="dialog-title">${safe(friend.name)}</h3>
      <p>${safe(friend.description || "")}</p>
      <div class="tags">${(friend.tags || []).map(tag => `<span class="tag">${safe(tag)}</span>`).join("")}</div>
    </div>`;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }
  list.addEventListener("click", event => {
    const card = event.target.closest(".friend-card");
    if (card) openFriend(Number(card.dataset.index));
  });
  list.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".friend-card");
    if (card) { event.preventDefault(); openFriend(Number(card.dataset.index)); }
  });
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }
  document.querySelector("#year").textContent = new Date().getFullYear();
  render();
})();
