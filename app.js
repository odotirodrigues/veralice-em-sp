(() => {
const { ROLES, METRO_GUIDE, KIT_VERAO_ITEMS } = window.ZINE_DATA;

const STORAGE_KEY = "veralice_sp_zine_v1";

const state = {
  doneRoles: new Set(),
  kitChecked: new Set(),
  notes: {},
  stationFilter: "todos",
  periodFilter: "todos",
  metroHighlight: "todos"
};

let toastTimer = null;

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
        notes: state.notes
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
  if (hash === "indice" || hash === "metro" || hash === "capa") {
    return hash;
  }
  const matched = ROLES.find((r) => r.slug === hash);
  return matched ? matched.slug : "capa";
}

function navigate(route) {
  if (window.location.hash !== `#${route}`) {
    window.location.hash = `#${route}`;
  } else {
    render();
  }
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
            <a href="#metro" class="zine-btn zine-btn--pink">MAPA DO METRÔ</a>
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
        <a href="#indice" class="zine-btn zine-btn--sm">↑ Voltar à Tracklist</a>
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
  } else if (route === "metro") {
    html = renderMetro();
  } else {
    const role = ROLES.find((r) => r.slug === route);
    html = role ? renderRole(role) : renderCover();
  }

  app.innerHTML = html;
  bindEvents(app);

  if (!preserveScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

// Atalhos de teclado (← e →) para folhear o zine no PC
window.addEventListener("keydown", (e) => {
  if (e.target && ["TEXTAREA", "INPUT"].includes(e.target.tagName)) return;
  const route = getCurrentRoute();
  const order = ["capa", "indice", ...ROLES.map((r) => r.slug), "metro"];
  const idx = order.indexOf(route);
  if (idx === -1) return;

  if (e.key === "ArrowRight" && idx < order.length - 1) {
    navigate(order[idx + 1]);
  } else if (e.key === "ArrowLeft" && idx > 0) {
    navigate(order[idx - 1]);
  }
});

window.addEventListener("hashchange", () => render());

loadState();
render();
})();
