(() => {
const data = window.ZINE_DATA || {};
const SUPABASE = data.SUPABASE || null;
const ROLES = data.ROLES || [];
const METRO_GUIDE = data.METRO_GUIDE || [];
const KIT_VERAO_ITEMS = data.KIT_VERAO_ITEMS || [];
const IDEA_VIBES = data.IDEA_VIBES || [];
const KNOWN_SP_PLACES = data.KNOWN_SP_PLACES || [];
const BONUS_IDEA_SUGGESTIONS = data.BONUS_IDEA_SUGGESTIONS || [];

const STORAGE_KEY = "veralice_sp_zine_v1";

const state = {
  doneRoles: new Set(),
  kitChecked: new Set(),
  notes: {},
  ideas: [],
  syncStatus: "syncing", // "syncing" | "online" | "offline"
  isSubmittingIdea: false,
  selectedVibe: "kpop",
  editingIdeaId: null,
  stationFilter: "todos",
  periodFilter: "todos",
  metroHighlight: "todos"
};

let toastTimer = null;
let ideasPollTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.doneRoles)) {
      state.doneRoles = new Set(parsed.doneRoles);
    }
    if (Array.isArray(parsed.kitChecked)) {
      state.kitChecked = new Set(parsed.kitChecked);
    }
    if (parsed.notes && typeof parsed.notes === "object") {
      state.notes = parsed.notes;
    }
    if (Array.isArray(parsed.ideas)) {
      state.ideas = parsed.ideas;
    }
  } catch {
    // Ignora erros de armazenamento (ex.: modo privado restrito)
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        doneRoles: [...state.doneRoles],
        kitChecked: [...state.kitChecked],
        notes: state.notes,
        ideas: state.ideas
      })
    );
  } catch {
    // Sem suporte a localStorage
  }
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2200);
}

function updateTopbar(activeView) {
  const count = state.doneRoles.size;
  const progressText = document.getElementById("progress-pill-text");
  const progressPill = document.getElementById("topbar-progress");

  if (progressText) {
    progressText.textContent = `${count}/${ROLES.length}`;
  }
  if (progressPill) {
    progressPill.classList.toggle("is-complete", count === ROLES.length);
  }

  document.querySelectorAll(".topbar-tab").forEach((tab) => {
    const target = tab.dataset.nav;
    const isActive =
      target === activeView || (activeView.startsWith("role-") && target === "indice");
    tab.classList.toggle("is-active", isActive);
  });
}

function getCurrentRoute() {
  const hash = (window.location.hash || "#capa").replace(/^#/, "").trim();
  if (hash === "indice" || hash === "metro" || hash === "capa" || hash === "ideias") {
    return hash;
  }
  const matched = ROLES.find((r) => r.slug === hash);
  return matched ? matched.slug : "capa";
}

function navigate(route) {
  const targetHash = `#${route}`;
  if (window.location.hash !== targetHash) {
    try {
      window.history.pushState(null, "", targetHash);
    } catch {
      window.location.hash = targetHash;
    }
  }
  render();
}

function toggleRoleDone(roleId) {
  const role = ROLES.find((r) => r.id === roleId);
  if (!role) return;

  if (state.doneRoles.has(roleId)) {
    state.doneRoles.delete(roleId);
    showToast(`"${role.shortName}" voltou para a lista!`);
  } else {
    state.doneRoles.add(roleId);
    if (state.doneRoles.size === ROLES.length) {
      showToast("★ TODOS OS 12 ROLÊS CONCLUÍDOS! ZEROU SP! ★");
    } else {
      showToast(`✓ "${role.shortName}" marcado como feito!`);
    }
  }
  saveState();
  render({ preserveScroll: true });
}

function mapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/* ==========================================================================
   Sincronização na Nuvem (Supabase REST API — compartilhado em tempo real)
   ========================================================================== */

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE.key,
    ...extra
  };
}

function mapCloudRow(row) {
  return {
    id: String(row.id),
    title: String(row.title || ""),
    vibe: String(row.vibe || "kpop"),
    customUrl: String(row.custom_url || ""),
    note: String(row.note || ""),
    done: Boolean(row.done),
    createdAt: row.created_at || ""
  };
}

function isUserTypingInIdeas() {
  if (state.editingIdeaId) return true;
  const active = document.activeElement;
  if (!active) return false;
  return Boolean(active.closest && active.closest("#idea-form, .idea-inline-edit"));
}

async function fetchCloudIdeas({ silent = false } = {}) {
  if (!SUPABASE || !SUPABASE.url || !SUPABASE.key) return;
  if (!silent) {
    state.syncStatus = "syncing";
    updateSyncBadge();
  }
  try {
    const endpoint = `${SUPABASE.url}/rest/v1/${SUPABASE.table}?select=*&order=created_at.desc`;
    const res = await fetch(endpoint, {
      method: "GET",
      headers: supabaseHeaders(),
      cache: "no-store"
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    const mapped = Array.isArray(rows) ? rows.map(mapCloudRow) : [];
    const changed = JSON.stringify(mapped) !== JSON.stringify(state.ideas);
    state.ideas = mapped;
    state.syncStatus = "online";
    saveState();

    if (getCurrentRoute() === "ideias") {
      if (changed && !isUserTypingInIdeas()) {
        render({ preserveScroll: true });
      } else {
        updateSyncBadge();
      }
    }
  } catch {
    state.syncStatus = "offline";
    updateSyncBadge();
  }
}

async function addCloudIdea({ title, vibe, customUrl, note }) {
  if (!SUPABASE || !SUPABASE.url || !SUPABASE.key) return false;
  state.isSubmittingIdea = true;
  try {
    const endpoint = `${SUPABASE.url}/rest/v1/${SUPABASE.table}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: supabaseHeaders({
        "Content-Type": "application/json",
        Prefer: "return=representation"
      }),
      body: JSON.stringify({
        title,
        vibe,
        custom_url: customUrl || "",
        note: note || "",
        done: false
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0]) {
      state.ideas.unshift(mapCloudRow(rows[0]));
    } else {
      await fetchCloudIdeas({ silent: true });
    }
    state.syncStatus = "online";
    saveState();
    return true;
  } catch {
    state.syncStatus = "offline";
    updateSyncBadge();
    return false;
  } finally {
    state.isSubmittingIdea = false;
  }
}

async function patchCloudIdea(id, patch) {
  if (!SUPABASE || !SUPABASE.url || !SUPABASE.key) return false;
  try {
    const endpoint = `${SUPABASE.url}/rest/v1/${SUPABASE.table}?id=eq.${encodeURIComponent(id)}`;
    const res = await fetch(endpoint, {
      method: "PATCH",
      headers: supabaseHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(patch)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.syncStatus = "online";
    return true;
  } catch {
    state.syncStatus = "offline";
    updateSyncBadge();
    return false;
  }
}

async function deleteCloudIdea(id) {
  if (!SUPABASE || !SUPABASE.url || !SUPABASE.key) return false;
  try {
    const endpoint = `${SUPABASE.url}/rest/v1/${SUPABASE.table}?id=eq.${encodeURIComponent(id)}`;
    const res = await fetch(endpoint, {
      method: "DELETE",
      headers: supabaseHeaders()
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.syncStatus = "online";
    return true;
  } catch {
    state.syncStatus = "offline";
    updateSyncBadge();
    return false;
  }
}

function updateSyncBadge() {
  const pill = document.getElementById("sync-status-pill");
  if (!pill) return;
  pill.classList.remove("is-syncing", "is-offline");
  if (state.syncStatus === "syncing") {
    pill.classList.add("is-syncing");
    pill.textContent = "↻ Sincronizando...";
  } else if (state.syncStatus === "offline") {
    pill.classList.add("is-offline");
    pill.textContent = "⚠ Sem nuvem (cópia local)";
  } else {
    pill.textContent = "☁ Sincronizado ao vivo";
  }
}

function manageIdeasPolling(route) {
  if (ideasPollTimer) {
    clearInterval(ideasPollTimer);
    ideasPollTimer = null;
  }
  if (route === "ideias") {
    fetchCloudIdeas({ silent: state.ideas.length > 0 });
    ideasPollTimer = setInterval(() => {
      if (!document.hidden && getCurrentRoute() === "ideias") {
        fetchCloudIdeas({ silent: true });
      }
    }, 10000);
  }
}

function normalizeUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (/^javascript:/i.test(trimmed)) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`;
  return "";
}

function detectLinkLabel(url) {
  const lower = url.toLowerCase();
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "▶ Vídeo no YouTube";
  if (lower.includes("tiktok.com")) return "♪ Vídeo no TikTok";
  if (lower.includes("instagram.com")) return "◈ Reels / Post no Instagram";
  if (lower.includes("google.com/maps") || lower.includes("goo.gl/maps")) return "📍 Link no Mapa";
  return "🌐 Abrir Site / Blog salvo";
}

function normalizeSearch(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function detectKnownPlace(text) {
  const clean = normalizeSearch(text);
  if (!clean) return null;
  return (
    KNOWN_SP_PLACES.find((place) =>
      place.keywords.some((kw) => clean.includes(normalizeSearch(kw)))
    ) || null
  );
}

function buildIdeaAutoLinks(title) {
  const qBase = title.toLowerCase().includes("são paulo") || title.toLowerCase().includes("sp")
    ? title
    : `${title} São Paulo`;
  return {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${qBase} vlog dica`)}`,
    tiktok: `https://www.tiktok.com/search?q=${encodeURIComponent(qBase)}`,
    blog: `https://www.google.com/search?q=${encodeURIComponent(`${qBase} blog roteiro dica`)}`,
    maps: mapsUrl(qBase)
  };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ==========================================================================
   Renderização das Views
   ========================================================================== */

function renderCover() {
  document.body.dataset.bg = "pink-dots";
  const doneCount = state.doneRoles.size;

  return `
    <div class="zine-header-row">
      <div class="ribbon-badge">EDIÇÃO ESPECIAL • 02 A 23 DE JANEIRO</div>
      <div class="dashed-sticker">★ K-POP • CINEMA • CULTURA • AR LIVRE ★</div>
    </div>

    <section class="cover-grid" aria-label="Capa do zine Veralice em São Paulo">
      <div>
        <div class="cover-stickers">
          <span class="sticker-word" style="background:#ffffff;color:#1c2434;transform:rotate(-1deg);">VERALICE</span>
          <div class="cover-stickers__row">
            <span class="sticker-word" style="background:#ffe066;color:#1c2434;transform:rotate(-1.5deg);">EM</span>
            <span class="sticker-word" style="background:#4f8df5;color:#ffffff;transform:rotate(0.8deg);">SÃO PAULO</span>
          </div>
        </div>

        <div class="notebook-card cover-card">
          <div class="washi-tape" style="--tape-color:#ffe066;"></div>
          <p class="cover-card__lead">
            <strong>Bem-vinda ao seu guia de sobrevivência em SP!</strong> Um zine clicável com
            <strong>12 rolês escolhidos a dedo</strong> para gastar pouco ou nada, saindo fácil do
            <strong>Jabaquara</strong> ou de <strong>Jurubatuba</strong>.
          </p>
          <p>
            Toque nos botões, filtre pela sua estação, abra os sites e o Google Maps direto dos
            rolês e vá marcando cada passeio que vocês fizerem!
          </p>

          <div class="cover-actions">
            <a href="#indice" class="zine-btn zine-btn--dark">ABRIR ÍNDICE INTERATIVO →</a>
            <a href="#ideias" class="zine-btn zine-btn--pink">★ IDEIAS DE ROLÊS</a>
            <a href="#metro" class="zine-btn">MAPA DO METRÔ</a>
          </div>
        </div>

        ${
          doneCount > 0
            ? `<div class="cover-mini-progress">
                 <span>★ Progresso salvo: ${doneCount} de ${ROLES.length} rolês feitos</span>
                 <a href="#indice" style="color:#c93b5b;">Continuar →</a>
               </div>`
            : ""
        }
      </div>

      <div>
        <figure class="cover-poster-frame">
          <div class="cover-poster-inner">
            <img src="assets/capa-zine.jpg" alt="Ilustração estilo scrapbook zine Veralice em São Paulo com metrô, MASP, câmera, fones e adesivos de verão" />
            <div class="cover-poster-title" aria-hidden="true">
              <span class="cover-poster-title__main">VERALICE</span>
              <span class="cover-poster-title__sub">EM <span class="cover-poster-title__sp">SP</span></span>
            </div>
          </div>
        </figure>
      </div>
    </section>

    <footer class="zine-footer">
      <span class="zine-footer__meta">VERALICE EM SP • Zine Interativo de Verão</span>
      <span class="zine-footer__meta">Página 1 de 15</span>
    </footer>
  `;
}

function renderIndex() {
  document.body.dataset.bg = "beige-grid";
  const doneCount = state.doneRoles.size;
  const pct = Math.round((doneCount / ROLES.length) * 100);

  const filtered = ROLES.filter((role) => {
    const matchStation =
      state.stationFilter === "todos" || role.stations.includes(state.stationFilter);
    const matchPeriod =
      state.periodFilter === "todos" ||
      (state.periodFilter === "dia" && role.period === "dia") ||
      (state.periodFilter === "noite" && role.period === "noite") ||
      (state.periodFilter === "feitos" && state.doneRoles.has(role.id)) ||
      (state.periodFilter === "pendentes" && !state.doneRoles.has(role.id));
    return matchStation && matchPeriod;
  });

  const stationChips = [
    { key: "todos", label: "Todas as estações" },
    { key: "jabaquara", label: "Metrô Jabaquara" },
    { key: "jurubatuba", label: "Estação Jurubatuba" },
    { key: "lilas", label: "Linha 5-Lilás" }
  ];

  const periodChips = [
    { key: "todos", label: "Tudo" },
    { key: "dia", label: "☀ Dia" },
    { key: "noite", label: "☾ Noite" },
    { key: "pendentes", label: "Faltam ir" },
    { key: "feitos", label: "✓ Já fui" }
  ];

  return `
    <div class="zine-header-row">
      <div class="ribbon-badge">ÍNDICE CLICÁVEL • TOQUE EM QUALQUER ROLÊ</div>
      <a href="#capa" class="zine-btn zine-btn--sm">← Capa</a>
    </div>

    <div class="sticker-title-group">
      <span class="sticker-word" style="background:#1c2434;color:#ffe066;transform:rotate(-1deg);">TRACKLIST</span>
      <span class="sticker-word" style="background:#f45b93;color:#ffffff;transform:rotate(1deg);">DE</span>
      <span class="sticker-word" style="background:#ffe066;color:#1c2434;transform:rotate(-0.8deg);">JANEIRO</span>
    </div>

    <section class="progress-banner" aria-label="Progresso dos rolês">
      <span class="progress-banner__text">
        ${
          doneCount === ROLES.length
            ? "★ Zerou o roteiro! 12 de 12 rolês feitos!"
            : `★ Checklist da viagem: ${doneCount} de ${ROLES.length} rolês feitos (${pct}%)`
        }
      </span>
      <div class="progress-bar-track" aria-hidden="true">
        <div class="progress-bar-fill" style="width:${pct}%;"></div>
      </div>
    </section>

    <section class="filter-toolbar" aria-label="Filtros da tracklist">
      <div class="filter-group">
        ${stationChips
          .map(
            (chip) => `
          <button
            type="button"
            class="filter-chip ${state.stationFilter === chip.key ? "is-active" : ""}"
            data-station-filter="${chip.key}"
          >${chip.label}</button>`
          )
          .join("")}
      </div>

      <div class="filter-group">
        ${periodChips
          .map(
            (chip) => `
          <button
            type="button"
            class="filter-chip ${state.periodFilter === chip.key ? "is-active" : ""}"
            data-period-filter="${chip.key}"
          >${chip.label}</button>`
          )
          .join("")}
      </div>
    </section>

    <section class="tracklist-grid" aria-label="Lista de 12 rolês">
      ${
        filtered.length === 0
          ? `<div class="empty-filter-box">
               <p style="margin:0 0 0.85rem;font-weight:700;">Nenhum rolê encontrado com esse filtro!</p>
               <button type="button" class="zine-btn zine-btn--pink zine-btn--sm" id="reset-filters-btn">Mostrar todos os 12 rolês</button>
             </div>`
          : filtered
              .map((role) => {
                const isDone = state.doneRoles.has(role.id);
                return `
                  <article class="track-card ${isDone ? "is-done" : ""}" style="--card-bg:${role.cardColor};" data-open-role="${role.slug}">
                    <div>
                      <div class="track-card__top">
                        <span class="track-card__date">${role.dateShort}</span>
                        <button
                          type="button"
                          class="track-card__check ${isDone ? "is-done" : ""}"
                          data-toggle-done="${role.id}"
                          aria-label="${isDone ? "Desmarcar" : "Marcar"} ${role.shortName} como feito"
                          title="${isDone ? "Já fui! Clique para desmarcar" : "Marcar como já fui"}"
                        >${isDone ? "✓" : ""}</button>
                      </div>
                      <h2 class="track-card__title">${role.number}. ${role.shortName}</h2>
                      <p class="track-card__sub">${role.tracklistSubtitle}</p>
                    </div>
                    ${isDone ? `<span class="track-card__done-pill">ROLÊ FEITO ✓</span>` : ""}
                  </article>
                `;
              })
              .join("")
      }
    </section>

    <footer class="zine-footer">
      <span class="zine-footer__meta">VERALICE EM SP • Índice Clicável (${filtered.length} de ${ROLES.length} rolês)</span>
      <div class="zine-footer__nav">
        <a href="#capa" class="zine-btn zine-btn--sm">← Capa</a>
        <a href="#ideias" class="zine-btn zine-btn--pink zine-btn--sm">★ Ideias de Rolês</a>
        <a href="#metro" class="zine-btn zine-btn--sm">Ir para Guia de Metrô →</a>
      </div>
    </footer>
  `;
}

function renderRole(role) {
  document.body.dataset.bg = role.bgTheme;
  const isDone = state.doneRoles.has(role.id);
  const noteVal = state.notes[role.id] || "";
  const prevRole = ROLES.find((r) => r.id === role.id - 1);
  const nextRole = ROLES.find((r) => r.id === role.id + 1);
  const pageNum = role.id + 2;

  return `
    <div class="zine-header-row">
      <div class="ribbon-badge">${role.dateBadge}</div>
      <div class="header-right-group">
        <span class="dashed-sticker">${role.highlightTag}</span>
        <button
          type="button"
          class="done-stamp-btn ${isDone ? "is-done" : ""}"
          data-toggle-done="${role.id}"
        >
          <span>${isDone ? "✓ ROLÊ FEITO!" : "○ MARCAR COMO FEITO"}</span>
        </button>
        <a href="#indice" class="zine-btn zine-btn--sm">↑ Índice</a>
      </div>
    </div>

    <div class="sticker-title-group">
      ${role.titleParts
        .map(
          (part) => `
        <span class="sticker-word" style="background:${part.bg};color:${part.color};transform:rotate(${part.rotate}deg);">
          ${part.text}
        </span>`
        )
        .join("")}
    </div>

    <section class="role-layout" aria-label="Detalhes do rolê ${role.shortName}">
      <div>
        <div class="notebook-card">
          <div class="washi-tape" style="--tape-color:${role.tapeColor};"></div>
          ${role.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          ${
            role.bulletList
              ? `<ul class="notebook-list">${role.bulletList.map((item) => `<li>${item}</li>`).join("")}</ul>`
              : ""
          }
          ${role.hours ? `<p>${role.hours}</p>` : ""}

          <div class="action-links">
            ${role.links
              .map((link) => {
                const styleClass =
                  link.style === "pink"
                    ? "zine-btn--pink"
                    : link.style === "blue"
                      ? "zine-btn--blue"
                      : "zine-btn--dark";
                return `
                  <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="zine-btn ${styleClass}">
                    ${link.label} ↗
                  </a>`;
              })
              .join("")}

            ${role.maps
              .map(
                (m) => `
              <a href="${mapsUrl(m.query)}" target="_blank" rel="noopener noreferrer" class="zine-btn zine-btn--maps">
                📍 ${role.maps.length > 1 ? `Mapa: ${m.label}` : "Abrir no Google Maps"}
              </a>`
              )
              .join("")}
          </div>
        </div>

        <div class="metro-ticket">
          <div class="metro-ticket__label">${role.ticketTitle}</div>
          <p class="metro-ticket__text">${role.ticketHtml}</p>
        </div>

        <details class="journal-box" ${noteVal ? "open" : ""}>
          <summary>
            <span>✎ Diário de Bordo — suas anotações desse rolê</span>
            <span class="journal-box__hint">${noteVal ? "salvo ✓" : "opcional"}</span>
          </summary>
          <textarea
            class="journal-textarea"
            data-note-role="${role.id}"
            placeholder="Ex.: o que vocês comeram, o que mais gostaram, dicas pra próxima vez..."
          >${escapeHtml(noteVal)}</textarea>
        </details>
      </div>

      <aside class="role-sidebar" aria-label="Dicas e foto do rolê">
        ${role.postIts
          .map(
            (postit) => `
          <div class="postit" style="--postit-bg:${postit.bg};--postit-rot:${postit.rotate}deg;">
            <h3 class="postit__title">${postit.title}</h3>
            <p class="postit__body">${postit.text}</p>
          </div>`
          )
          .join("")}

        ${
          role.polaroid
            ? `
          <figure class="polaroid">
            <div class="polaroid__img-wrap">
              <img src="${role.polaroid.src}" alt="${role.polaroid.alt}" loading="lazy" />
            </div>
            <figcaption class="polaroid__caption">${role.polaroid.caption}</figcaption>
          </figure>`
            : ""
        }
      </aside>
    </section>

    <footer class="zine-footer">
      <span class="zine-footer__meta">VERALICE EM SP • ${role.footerLabel} • Página ${pageNum} de 15</span>
      <div class="zine-footer__nav">
        ${
          prevRole
            ? `<a href="#${prevRole.slug}" class="zine-btn zine-btn--sm">← ${prevRole.number}. ${prevRole.shortName}</a>`
            : `<a href="#indice" class="zine-btn zine-btn--sm">← Tracklist</a>`
        }
        ${
          nextRole
            ? `<a href="#${nextRole.slug}" class="zine-btn zine-btn--sm">Próximo: ${role.nextLabel} →</a>`
            : `<a href="#metro" class="zine-btn zine-btn--sm">Próximo: Guia de Metrô →</a>`
        }
      </div>
    </footer>
  `;
}

function renderMetro() {
  document.body.dataset.bg = "blue-grid";

  return `
    <div class="zine-header-row">
      <div class="ribbon-badge">MAPA DE BOLSO • SAÍDAS & DICAS DE ECONOMIA</div>
      <div class="header-right-group">
        <a href="#indice" class="zine-btn zine-btn--sm">↑ Índice</a>
        <a href="#capa" class="zine-btn zine-btn--sm">Capa</a>
      </div>
    </div>

    <div class="sticker-title-group">
      <span class="sticker-word" style="background:#4f8df5;color:#ffffff;transform:rotate(-0.8deg);">GUIA DO METRÔ</span>
      <span class="sticker-word" style="background:#ffe066;color:#1c2434;transform:rotate(0.9deg);">& KIT VERÃO</span>
    </div>

    <div class="filter-toolbar" aria-label="Destacar estação de saída">
      <div class="filter-group">
        <button type="button" class="filter-chip ${state.metroHighlight === "todos" ? "is-active" : ""}" data-metro-filter="todos">Mostrar todas as saídas</button>
        <button type="button" class="filter-chip ${state.metroHighlight === "jabaquara" ? "is-active" : ""}" data-metro-filter="jabaquara">Saindo do Jabaquara</button>
        <button type="button" class="filter-chip ${state.metroHighlight === "jurubatuba" ? "is-active" : ""}" data-metro-filter="jurubatuba">Saindo de Jurubatuba</button>
      </div>
      <a href="https://www.metro.sp.gov.br/wp-content/uploads/2023/12/mapa-da-rede-metro.pdf" target="_blank" rel="noopener noreferrer" class="zine-btn zine-btn--dark zine-btn--sm">
        Mapa Oficial da Rede Metrô SP ↗
      </a>
    </div>

    <div class="metro-table-wrap">
      <table class="metro-table">
        <thead>
          <tr>
            <th style="width:24%;">Ponto de Saída</th>
            <th style="width:38%;">Destinos Diretos (Sem Baldeação)</th>
            <th style="width:38%;">Com 1 Baldeação Rápida</th>
          </tr>
        </thead>
        <tbody>
          ${METRO_GUIDE.filter(
            (row) => state.metroHighlight === "todos" || state.metroHighlight === row.id
          )
            .map(
              (row) => `
            <tr class="${state.metroHighlight === row.id ? "is-highlighted" : ""}">
              <td>
                <div class="${row.lineClass}" style="font-size:1.02rem;">${row.origin}</div>
                <div style="font-size:0.86rem;color:var(--ink-soft);margin-top:0.15rem;">${row.lineLabel}</div>
              </td>
              <td>
                <div class="metro-dest-list">
                  ${row.direct
                    .map((item) => {
                      const role = ROLES.find((r) => r.id === item.roleId);
                      const isDone = state.doneRoles.has(item.roleId);
                      return `
                        <a href="#${role.slug}" class="metro-dest-chip ${isDone ? "is-done" : ""}">
                          ${isDone ? "✓ " : ""}${item.label}
                        </a>`;
                    })
                    .join("")}
                </div>
              </td>
              <td>
                <div class="metro-dest-list">
                  ${row.transfer
                    .map((item) => {
                      const role = ROLES.find((r) => r.id === item.roleId);
                      const isDone = state.doneRoles.has(item.roleId);
                      return `
                        <a href="#${role.slug}" class="metro-dest-chip ${isDone ? "is-done" : ""}">
                          <span>${isDone ? "✓ " : ""}${item.label}</span>
                          <span class="metro-dest-note">(${item.note})</span>
                        </a>`;
                    })
                    .join("")}
                </div>
              </td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <section class="kit-postits-grid" aria-label="Dicas extras e Kit Janeiro em SP">
      <div class="postit" style="--postit-bg:#ffcce0;--postit-rot:-1.1deg;">
        <h3 class="postit__title">★ SEGUNDAS LIVRES</h3>
        <p class="postit__body">
          Quase todos os museus e centros culturais fecham às segundas — dia oficial de descanso ou
          maratona de filmes em casa.
        </p>
      </div>

      <div class="postit" style="--postit-bg:#fff08a;--postit-rot:0.9deg;">
        <h3 class="postit__title">★ KIT JANEIRO EM SP (CHECKLIST)</h3>
        <ul class="kit-checklist">
          ${KIT_VERAO_ITEMS.map((item) => {
            const checked = state.kitChecked.has(item.id);
            return `
              <li>
                <label>
                  <input type="checkbox" data-kit-item="${item.id}" ${checked ? "checked" : ""} />
                  <span class="${checked ? "is-checked" : ""}">${item.label}</span>
                </label>
              </li>`;
          }).join("")}
        </ul>
      </div>

      <div class="postit" style="--postit-bg:#c1f4d6;--postit-rot:-0.8deg;">
        <h3 class="postit__title">★ BOA VIAGEM!</h3>
        <p class="postit__body">
          Aproveite muito cada passeio, tire muitas fotos e volte sempre para São Paulo!
        </p>
      </div>
    </section>

    <footer class="zine-footer">
      <span class="zine-footer__meta">VERALICE EM SP • Guia Interativo • Página 15 de 15</span>
      <div class="zine-footer__nav">
        <a href="#role-12" class="zine-btn zine-btn--sm">← 12. IMS + CineSesc</a>
        <a href="#ideias" class="zine-btn zine-btn--pink zine-btn--sm">★ Ideias de Rolês</a>
        <a href="#indice" class="zine-btn zine-btn--sm">↑ Voltar à Tracklist</a>
      </div>
    </footer>
  `;
}

function renderIdeas() {
  document.body.dataset.bg = "ideas-grid";

  return `
    <div class="zine-header-row">
      <div class="ribbon-badge">MURAL LIVRE • SUAS VONTADES & DESCOBERTAS EM SP</div>
      <div class="header-right-group">
        <span class="dashed-sticker">★ VÍDEOS • BLOGS • SITES • MAPA ★</span>
        <a href="#indice" class="zine-btn zine-btn--sm">↑ Tracklist</a>
      </div>
    </div>

    <div class="sticker-title-group">
      <span class="sticker-word" style="background:#f45b93;color:#ffffff;transform:rotate(-1deg);">IDEIAS</span>
      <span class="sticker-word" style="background:#ffe066;color:#1c2434;transform:rotate(0.9deg);">DE</span>
      <span class="sticker-word" style="background:#1c2434;color:#ffe066;transform:rotate(-0.7deg);">ROLÊS</span>
    </div>

    <section class="ideas-layout" aria-label="Adicionar e explorar ideias de rolês">
      <div class="notebook-card">
        <div class="washi-tape" style="--tape-color:#ffa8c8;"></div>
        <form class="idea-form" id="idea-form" autocomplete="off">
          <div class="idea-field">
            <label for="idea-title">O que você quer fazer ou onde quer ir em SP?</label>
            <input
              id="idea-title"
              name="title"
              type="text"
              class="idea-input"
              required
              maxlength="120"
              placeholder="Ex.: Ir no MASP, Cafeteria coreana, Beco do Batman, Karaokê..."
            />
            <div class="idea-detected-hint" id="idea-detected-hint"></div>
          </div>

          <div class="idea-field">
            <label>Qual é a vibe desse rolê?</label>
            <div class="vibe-picker" role="group" aria-label="Escolher vibe do rolê">
              ${IDEA_VIBES.map(
                (v) => `
                <button
                  type="button"
                  class="vibe-option ${state.selectedVibe === v.id ? "is-selected" : ""}"
                  style="--vibe-bg:${v.color};"
                  data-select-vibe="${v.id}"
                >${v.label}</button>`
              ).join("")}
            </div>
          </div>

          <div class="idea-field">
            <label for="idea-url">
              Link de vídeo, site ou blog
              <span class="idea-field__opt">(opcional — cole um link do YouTube, TikTok, Instagram ou blog)</span>
            </label>
            <input
              id="idea-url"
              name="url"
              type="text"
              class="idea-input"
              placeholder="https://... (se deixar vazio, geramos os links automaticamente!)"
            />
          </div>

          <div class="idea-field">
            <label for="idea-note">
              Anotação / por que quero ir
              <span class="idea-field__opt">(opcional)</span>
            </label>
            <textarea
              id="idea-note"
              name="note"
              class="idea-textarea"
              maxlength="260"
              placeholder="Ex.: Vi um vídeo com sobremesa coreana linda, ou tentar ir de terça grátis..."
            ></textarea>
          </div>

          <div class="idea-auto-box">
            <strong>★ Links automáticos:</strong> toda ideia que você adicionar já ganha botões diretos para
            <strong>vídeos no YouTube</strong>, <strong>TikTok</strong>, <strong>blogs/guias</strong>,
            <strong>Google Maps</strong> e o <strong>site oficial</strong> (quando reconhecido em SP)!
          </div>

          <button type="submit" class="zine-btn zine-btn--pink">+ Adicionar ideia ao mural</button>
        </form>
      </div>

      <div>
        <div class="ideas-board-header">
          <h2 class="ideas-board-title">
            ★ Mural Compartilhado (${state.ideas.length} ${state.ideas.length === 1 ? "ideia" : "ideias"})
          </h2>
          <div class="ideas-board-actions">
            <span
              id="sync-status-pill"
              class="sync-pill ${state.syncStatus === "syncing" ? "is-syncing" : state.syncStatus === "offline" ? "is-offline" : ""}"
            >
              ${
                state.syncStatus === "syncing"
                  ? "↻ Sincronizando..."
                  : state.syncStatus === "offline"
                    ? "⚠ Sem nuvem (cópia local)"
                    : "☁ Sincronizado ao vivo"
              }
            </span>
            <button type="button" class="zine-btn zine-btn--sm" id="refresh-ideas-btn" title="Buscar novidades da nuvem agora">↻ Atualizar</button>
            ${
              state.ideas.length > 0
                ? `<button type="button" class="zine-btn zine-btn--sm" id="copy-ideas-btn">📋 WhatsApp</button>`
                : ""
            }
          </div>
        </div>

        <div class="ideas-grid">
          ${
            state.ideas.length === 0
              ? `<div class="ideas-empty">
                   <p style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;">Seu mural ainda está em branco!</p>
                   <p style="color:var(--ink-soft);font-size:0.92rem;">Escreva aqui do lado qualquer lugar, café, museu ou passeio que der vontade de conhecer em SP — ou clique numa das sugestões bônus abaixo.</p>
                 </div>`
              : state.ideas
                  .map((idea) => {
                    const vibeObj = IDEA_VIBES.find((v) => v.id === idea.vibe) || IDEA_VIBES[0];
                    const official = detectKnownPlace(idea.title);
                    const auto = buildIdeaAutoLinks(idea.title);
                    const savedUrl = normalizeUrl(idea.customUrl);
                    const showOfficial =
                      official && (!savedUrl || normalizeSearch(official.url) !== normalizeSearch(savedUrl));
                    const isEditing = state.editingIdeaId === idea.id;

                    return `
                      <article class="idea-card ${idea.done ? "is-done" : ""}" style="--idea-bg:${vibeObj.color};">
                        <div class="idea-card__top">
                          <span class="idea-card__vibe">${vibeObj.label}</span>
                          <div class="idea-card__controls">
                            <button
                              type="button"
                              class="idea-icon-btn ${idea.done ? "is-done" : ""}"
                              data-idea-done="${idea.id}"
                              title="${idea.done ? "Desmarcar" : "Marcar como feito"}"
                              aria-label="Marcar ideia como feita"
                            >${idea.done ? "✓" : "○"}</button>
                            <button
                              type="button"
                              class="idea-icon-btn"
                              data-idea-edit-link="${idea.id}"
                              title="${savedUrl ? "Editar link salvo" : "Adicionar link de vídeo/site"}"
                              aria-label="Editar link da ideia"
                            >🔗</button>
                            <button
                              type="button"
                              class="idea-icon-btn idea-icon-btn--danger"
                              data-idea-delete="${idea.id}"
                              title="Remover ideia"
                              aria-label="Remover ideia"
                            >✕</button>
                          </div>
                        </div>

                        <h3 class="idea-card__title">${escapeHtml(idea.title)}</h3>
                        ${idea.note ? `<p class="idea-card__note">${escapeHtml(idea.note)}</p>` : ""}

                        <div class="idea-card__links">
                          ${
                            savedUrl
                              ? `<a href="${escapeHtml(savedUrl)}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--saved">
                                   ${detectLinkLabel(savedUrl)} ↗
                                 </a>`
                              : ""
                          }
                          ${
                            showOfficial
                              ? `<a href="${official.url}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--official">
                                   ★ ${official.label} ↗
                                 </a>`
                              : ""
                          }
                          <a href="${auto.youtube}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--yt">
                            ▶ Vídeos (YouTube) ↗
                          </a>
                          <a href="${auto.tiktok}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--tiktok">
                            ♪ TikTok ↗
                          </a>
                          <a href="${auto.blog}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--blog">
                            ✎ Blogs & Matérias ↗
                          </a>
                          <a href="${auto.maps}" target="_blank" rel="noopener noreferrer" class="idea-link-chip idea-link-chip--maps">
                            📍 Maps ↗
                          </a>
                        </div>

                        ${
                          isEditing
                            ? `<form class="idea-inline-edit" data-idea-save-link="${idea.id}">
                                 <input type="text" name="editUrl" value="${escapeHtml(idea.customUrl || "")}" placeholder="Cole o link do vídeo, site ou blog..." />
                                 <button type="submit" class="zine-btn zine-btn--dark zine-btn--sm">Salvar link</button>
                               </form>`
                            : ""
                        }
                      </article>
                    `;
                  })
                  .join("")
          }
        </div>
      </div>
    </section>

    <section class="bonus-section" aria-label="Sugestões extras de rolês em SP">
      <h2 class="bonus-section__title">★ Quer inspiração extra? Adicione com 1 clique ao seu mural:</h2>
      <div class="bonus-grid">
        ${BONUS_IDEA_SUGGESTIONS.map((item, idx) => {
          const alreadyAdded = state.ideas.some(
            (i) => normalizeSearch(i.title) === normalizeSearch(item.title)
          );
          return `
            <div class="bonus-card">
              <div>
                <h3 class="bonus-card__title">${item.title}</h3>
                <p class="bonus-card__note">${item.note}</p>
              </div>
              <button
                type="button"
                class="zine-btn zine-btn--sm ${alreadyAdded ? "" : "zine-btn--dark"}"
                data-add-bonus="${idx}"
                ${alreadyAdded ? "disabled" : ""}
              >${alreadyAdded ? "✓ Já está no mural" : "+ Adicionar ao mural"}</button>
            </div>`;
        }).join("")}
      </div>
    </section>

    <footer class="zine-footer">
      <span class="zine-footer__meta">VERALICE EM SP • Mural Compartilhado na Nuvem (atualiza automaticamente!)</span>
      <div class="zine-footer__nav">
        <a href="#indice" class="zine-btn zine-btn--sm">← Tracklist (12 rolês)</a>
        <a href="#metro" class="zine-btn zine-btn--sm">Guia de Metrô →</a>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   Eventos & Ciclo Principal
   ========================================================================== */

function bindEvents(app) {
  app.querySelectorAll("[data-toggle-done]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const roleId = Number(btn.dataset.toggleDone);
      toggleRoleDone(roleId);
    });
  });

  app.querySelectorAll("[data-open-role]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-toggle-done]")) return;
      navigate(card.dataset.openRole);
    });
  });

  app.querySelectorAll("[data-station-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.stationFilter = btn.dataset.stationFilter;
      render({ preserveScroll: true });
    });
  });

  app.querySelectorAll("[data-period-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.periodFilter = btn.dataset.periodFilter;
      render({ preserveScroll: true });
    });
  });

  const resetBtn = app.querySelector("#reset-filters-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.stationFilter = "todos";
      state.periodFilter = "todos";
      render({ preserveScroll: true });
    });
  }

  app.querySelectorAll("[data-metro-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.metroHighlight = btn.dataset.metroFilter;
      render({ preserveScroll: true });
    });
  });

  app.querySelectorAll("[data-kit-item]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const id = checkbox.dataset.kitItem;
      if (checkbox.checked) {
        state.kitChecked.add(id);
      } else {
        state.kitChecked.delete(id);
      }
      saveState();
      render({ preserveScroll: true });
    });
  });

  app.querySelectorAll("[data-note-role]").forEach((textarea) => {
    let timer = null;
    textarea.addEventListener("input", () => {
      const roleId = Number(textarea.dataset.noteRole);
      state.notes[roleId] = textarea.value;
      clearTimeout(timer);
      timer = setTimeout(() => {
        saveState();
        const hint = textarea.closest("details")?.querySelector(".journal-box__hint");
        if (hint) {
          hint.textContent = textarea.value.trim() ? "salvo ✓" : "opcional";
        }
      }, 250);
    });
  });

  // Eventos da página IDEIAS DE ROLÊS
  const ideaTitleInput = app.querySelector("#idea-title");
  const detectedHint = app.querySelector("#idea-detected-hint");
  if (ideaTitleInput && detectedHint) {
    ideaTitleInput.addEventListener("input", () => {
      const match = detectKnownPlace(ideaTitleInput.value);
      if (match) {
        detectedHint.textContent = `★ Site oficial detectado: ${match.label} (será linkado automaticamente!)`;
        detectedHint.classList.add("is-visible");
      } else {
        detectedHint.textContent = "";
        detectedHint.classList.remove("is-visible");
      }
    });
  }

  app.querySelectorAll("[data-select-vibe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedVibe = btn.dataset.selectVibe;
      app.querySelectorAll("[data-select-vibe]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.selectVibe === state.selectedVibe);
      });
    });
  });

  const ideaForm = app.querySelector("#idea-form");
  if (ideaForm) {
    ideaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (state.isSubmittingIdea) return;
      const title = ideaForm.elements.title.value.trim();
      if (!title) return;
      const customUrl = normalizeUrl(ideaForm.elements.url.value);
      const note = ideaForm.elements.note.value.trim();

      const submitBtn = ideaForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "☁ Salvando na nuvem...";
      }

      const ok = await addCloudIdea({
        title,
        vibe: state.selectedVibe,
        customUrl,
        note
      });

      if (ok) {
        showToast(`☁ "${title}" salvo na nuvem para todos verem!`);
      } else {
        showToast("⚠ Sem conexão agora — tente novamente em instantes.");
      }
      render({ preserveScroll: true });
    });
  }

  const refreshIdeasBtn = app.querySelector("#refresh-ideas-btn");
  if (refreshIdeasBtn) {
    refreshIdeasBtn.addEventListener("click", async () => {
      await fetchCloudIdeas({ silent: false });
      render({ preserveScroll: true });
      showToast("☁ Mural atualizado!");
    });
  }

  app.querySelectorAll("[data-idea-done]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const idea = state.ideas.find((i) => i.id === btn.dataset.ideaDone);
      if (!idea) return;
      idea.done = !idea.done;
      saveState();
      render({ preserveScroll: true });
      const ok = await patchCloudIdea(idea.id, { done: idea.done });
      showToast(
        ok
          ? idea.done
            ? `✓ "${idea.title}" marcado como feito!`
            : `"${idea.title}" reaberto!`
          : "⚠ Não foi possível sincronizar agora."
      );
    });
  });

  app.querySelectorAll("[data-idea-delete]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.ideaDelete;
      state.ideas = state.ideas.filter((i) => i.id !== id);
      if (state.editingIdeaId === id) state.editingIdeaId = null;
      saveState();
      render({ preserveScroll: true });
      const ok = await deleteCloudIdea(id);
      showToast(ok ? "Ideia removida do mural compartilhado." : "⚠ Erro ao remover da nuvem.");
    });
  });

  app.querySelectorAll("[data-idea-edit-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.ideaEditLink;
      state.editingIdeaId = state.editingIdeaId === id ? null : id;
      render({ preserveScroll: true });
    });
  });

  app.querySelectorAll("[data-idea-save-link]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = form.dataset.ideaSaveLink;
      const idea = state.ideas.find((i) => i.id === id);
      if (!idea) return;
      const raw = form.elements.editUrl.value.trim();
      idea.customUrl = normalizeUrl(raw);
      state.editingIdeaId = null;
      saveState();
      render({ preserveScroll: true });
      const ok = await patchCloudIdea(id, { custom_url: idea.customUrl });
      showToast(
        ok
          ? idea.customUrl
            ? "🔗 Link salvo na nuvem!"
            : "Link removido."
          : "⚠ Erro ao salvar link na nuvem."
      );
    });
  });

  app.querySelectorAll("[data-add-bonus]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (state.isSubmittingIdea) return;
      const item = BONUS_IDEA_SUGGESTIONS[Number(btn.dataset.addBonus)];
      if (!item) return;
      btn.disabled = true;
      btn.textContent = "☁ Salvando...";
      const ok = await addCloudIdea({
        title: item.title,
        vibe: item.vibe,
        customUrl: item.customUrl || "",
        note: item.note || ""
      });
      showToast(ok ? `☁ "${item.title}" foi pro mural compartilhado!` : "⚠ Erro ao salvar na nuvem.");
      render({ preserveScroll: true });
    });
  });

  const copyIdeasBtn = app.querySelector("#copy-ideas-btn");
  if (copyIdeasBtn) {
    copyIdeasBtn.addEventListener("click", async () => {
      const lines = [
        "★ IDEIAS DE ROLÊS EM SP — VERALICE ★",
        "",
        ...state.ideas.map((idea, i) => {
          const official = detectKnownPlace(idea.title);
          const auto = buildIdeaAutoLinks(idea.title);
          const mainLink = normalizeUrl(idea.customUrl) || official?.url || auto.youtube;
          const status = idea.done ? "[✓]" : "[ ]";
          const notePart = idea.note ? ` — ${idea.note}` : "";
          return `${status} ${i + 1}. ${idea.title}${notePart}\n   ${mainLink}`;
        })
      ];
      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        showToast("📋 Lista copiada! Só colar no WhatsApp!");
      } catch {
        showToast("Não foi possível copiar automaticamente.");
      }
    });
  }
}

function render({ preserveScroll = false } = {}) {
  const app = document.getElementById("app");
  if (!app) return;

  const route = getCurrentRoute();
  updateTopbar(route);

  let html = "";
  if (route === "capa") {
    html = renderCover();
  } else if (route === "indice") {
    html = renderIndex();
  } else if (route === "ideias") {
    html = renderIdeas();
  } else if (route === "metro") {
    html = renderMetro();
  } else {
    const role = ROLES.find((r) => r.slug === route);
    html = role ? renderRole(role) : renderCover();
  }

  app.innerHTML = html;
  bindEvents(app);

  if (!preserveScroll) {
    window.scrollTo(0, 0);
    manageIdeasPolling(route);
  }
}

// Intercepta cliques em links internos (#capa, #indice, #ideias, #metro, #role-XX)
// para garantir navegação instantânea em qualquer navegador/webview
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute("href") || "";
  const route = href.replace(/^#/, "").trim();
  if (!route) return;
  e.preventDefault();
  navigate(route);
});

// Atalhos de teclado (← e →) para folhear o zine no PC
window.addEventListener("keydown", (e) => {
  if (e.target && ["TEXTAREA", "INPUT"].includes(e.target.tagName)) return;
  const route = getCurrentRoute();
  const order = ["capa", "indice", ...ROLES.map((r) => r.slug), "metro", "ideias"];
  const idx = order.indexOf(route);
  if (idx === -1) return;

  if (e.key === "ArrowRight" && idx < order.length - 1) {
    navigate(order[idx + 1]);
  } else if (e.key === "ArrowLeft" && idx > 0) {
    navigate(order[idx - 1]);
  }
});

window.addEventListener("hashchange", () => render());
window.addEventListener("popstate", () => render());
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && getCurrentRoute() === "ideias") {
    fetchCloudIdeas({ silent: true });
  }
});

loadState();
render();
fetchCloudIdeas({ silent: true });
})();
