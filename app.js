"use strict";
{
  const $ = (id) => document.getElementById(id);
  const PREIS = Object.fromEntries(REQUISITEN.map((r) => [r.id, r.preis]));
  const NAME = Object.fromEntries(REQUISITEN.map((r) => [r.id, r.name]));
  const SPEICHER = "trickerion_de_v1";

  // ---- Symbole ----
  const bild = (name, alt) => `<img class="sym" src="bilder/symbole/${name}.webp" alt="${alt}">`;
  const bogen = (name, alt) => `<span class="bogen">${bild(name, alt)}<svg viewBox="0 0 40 10" aria-hidden="true"><path d="M2 9Q20-3 35 6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M39 9.5l-7.5-1 4.5-6z" fill="currentColor"/></svg></span>`;
  const FARBE = { 1: "#c79a22", 16: "#c8641f", 36: "#a52a33" };
  const ZACKEN = "M20 2.5l5.3 11.3 12.2 1.6-9 8.5 2.3 12.3L20 30.2 9.2 36.2l2.3-12.3-9-8.5 12.2-1.6z";
  const stern = (wert) => `<svg class="stern" viewBox="0 0 40 39" role="img" aria-label="Mindestruhm ${wert}"><path d="${ZACKEN}" fill="#fbf1d3" stroke="#3b1f14" stroke-width="3.6" stroke-linejoin="round"/><path d="${ZACKEN}" fill="none" stroke="${FARBE[wert]}" stroke-width="1.8" stroke-linejoin="round"/><text class="n${wert}" x="20" y="26" text-anchor="middle">${wert}</text></svg>`;
  const plaettchen = `<svg class="sym" viewBox="0 0 30 30" role="img" aria-label="Trickplättchen"><g fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 24v3.5h21.5V6H24"/><path d="M2 2h22v22H2z"/><path d="M13 3l2.6 7.4L23 13l-7.4 2.6L13 23l-2.6-7.4L3 13l7.4-2.6z"/></g></svg>`;
  const stufen = `<span class="stufen" role="img" aria-label="Fehlende Requisiten"><i>•</i><i>••</i><i>•••</i></span>`;

  const SPALTEN = [
    { kopf: bild("mindestruhm", "Mindestruhm"), text: "Mindestruhm" },
    { kopf: stufen, text: "Requisiten, die dir noch fehlen" },
    { kopf: bogen("muenze", "Kosten"), text: "Münzen, um sie zu kaufen", k: "trenn" },
    { kopf: bild("ruhm", "Ruhm"), text: "Erlös: Ruhm" },
    { kopf: bild("muenze", "Münzen"), text: "Erlös: Münzen" },
    { kopf: bild("splitter", "Splitter"), text: "Erlös: Trickerion-Splitter" },
    { kopf: plaettchen, text: "Anzahl der Trickplättchen", k: "trenn" },
    { kopf: bogen("aktion", "Aktionspunkte"), text: "Aktionspunkte zum Vorbereiten" },
  ];
  const SORTIERUNG = [["ruhm", "ruhm", "Ruhm"], ["muenzen", "muenze", "Münzen"], ["splitter", "splitter", "Splitter"]];

  // ---- Zustand ----
  const z = { eigene: {}, markt: {}, sortierung: "ruhm", schulen: [], ruhmstufen: [], nurMarkt: false, effekte: false, phasen: false };
  try { Object.assign(z, JSON.parse(localStorage.getItem(SPEICHER)) || {}); } catch { /* ohne Speicher starten */ }

  // Ohne Auswahl passt alles, sonst jeder angeklickte Wert.
  const passt = (auswahl, wert) => !auswahl.length || auswahl.includes(wert);
  const umschalten = (auswahl, wert) => auswahl.includes(wert) ? auswahl.filter((x) => x !== wert) : [...auswahl, wert];

  function auswerten() {
    return ZAUBER
      .filter((t) => passt(z.schulen, t.schule) && passt(z.ruhmstufen, t.mindestruhm))
      .map((t) => {
        const fehlt = Object.entries(t.requisiten).map(([r, n]) => [r, n - (z.eigene[r] || 0)]).filter(([, n]) => n > 0);
        return { ...t, fehlt, kosten: fehlt.reduce((s, [r, n]) => s + n * PREIS[r], 0) };
      })
      .filter((t) => !z.nurMarkt || t.fehlt.every(([r]) => z.markt[r]))
      .sort((a, b) => a.kosten - b.kosten || b[z.sortierung] - a[z.sortierung]);
  }

  // ---- Anzeige ----
  const requisit = (id) => `<img src="bilder/requisiten/${id}.webp" width="90" height="90" alt="${NAME[id]}">`;

  function faecher(ziel, eintraege, mindestens) {
    const belegt = Object.entries(eintraege).map(([id, n]) =>
      `<button type="button" data-id="${id}" aria-label="${NAME[id]} entfernen">${requisit(id)}${n > 1 ? `<b>${n}</b>` : ""}</button>`);
    const frei = Math.max(0, mindestens - belegt.length);
    $(ziel).innerHTML = belegt.join("") + "<span class='fach'></span>".repeat(frei);
  }

  const zeile = (t) => `<tr data-id="${t.id}">
    <td><img class="schule" src="bilder/symbole/${t.schule}.webp" alt="${SCHULEN.find((s) => s.id === t.schule).name}"></td>
    <th scope="row"><button type="button" aria-haspopup="dialog">${t.name}</button></th>
    <td>${stern(t.mindestruhm)}</td>
    <td><div class="fehlt">${t.fehlt.map(([r, n]) => `<span>${requisit(r)}<b>${n}</b></span>`).join("")}</div></td>
    <td class="trenn kosten">${t.kosten || ""}</td>
    <td>${t.ruhm || ""}</td><td>${t.muenzen || ""}</td><td>${t.splitter || ""}</td>
    <td class="trenn">${t.plaettchen}</td><td>${t.aktionen}</td></tr>`;

  const effekt = (t) => `<li data-id="${t.id}"><img src="bilder/boni/${t.id}.webp" alt="">
    <div><button type="button" aria-haspopup="dialog">${t.name}</button><p>${t.bonus}</p></div></li>`;

  function zeigen() {
    try { localStorage.setItem(SPEICHER, JSON.stringify(z)); } catch { /* nicht speicherbar */ }
    faecher("werkstatt-faecher", z.eigene, 6);
    faecher("markt-faecher", z.markt, 4);

    const tabelle = !z.effekte && !z.phasen;
    const markt = z.nurMarkt && tabelle;
    $("marktplatz").hidden = !markt;
    $("tafeln").classList.toggle("zwei", markt);
    $("nur-markt").checked = z.nurMarkt;
    $("nur-markt").disabled = !tabelle;
    $("effekte").checked = z.effekte;
    $("phasen").checked = z.phasen;
    $("filter").classList.toggle("ruht", z.phasen);
    $("tabellenansicht").hidden = !tabelle;
    $("effektansicht").hidden = !z.effekte;
    $("phasenansicht").hidden = !z.phasen;

    const ruhm = z.effekte ? [36] : z.ruhmstufen;
    for (const [gruppe, auswahl] of [["schulen", z.schulen], ["sterne", ruhm.map(String)]]) {
      $(gruppe).classList.toggle("gewaehlt", auswahl.length > 0);
      for (const b of $(gruppe).children) b.setAttribute("aria-pressed", auswahl.includes(b.dataset.wert));
    }
    for (const b of $("sterne").children) b.disabled = !tabelle;
    for (const b of $("schulen").children) b.disabled = z.phasen;
    for (const e of document.getElementsByName("sortierung")) e.checked = e.value === z.sortierung;

    if (z.effekte) {
      $("effektansicht").innerHTML = SCHULEN.filter((s) => passt(z.schulen, s.id)).map((s) =>
        `<section class="effekte"><h3><img src="bilder/symbole/${s.id}.webp" alt="">${s.titel}</h3>
        <ul>${ZAUBER.filter((t) => t.bonus && t.schule === s.id).map(effekt).join("")}</ul></section>`).join("") +
        `<p class="hinweis">Die Effekte zählen nur mit der Erweiterung „Die Dunklen Gassen“ und nur, wenn du am Spielende auch alle Requisiten des Tricks besitzt.</p>`;
      return;
    }
    const liste = auswerten();
    $("zeilen").innerHTML = liste.map(zeile).join("");
    $("leer").hidden = liste.length > 0;
    $("leer").textContent = Object.keys(z.markt).length
      ? "Mit den Requisiten am Markt lässt sich gerade keiner dieser Tricks vorbereiten."
      : "Tippe oben beim Marktplatz die Requisiten an, die gerade am Markt liegen.";
  }

  // ---- Feste Teile aufbauen ----
  const knopf = (r) => `<button type="button" data-id="${r.id}" aria-label="${r.name} hinzufügen">${requisit(r.id)}</button>`;
  $("werkstatt-raster").innerHTML = $("markt-raster").innerHTML = REQUISITEN.map(knopf).join("");
  $("schulen").innerHTML = SCHULEN.map((s) => `<button type="button" data-wert="${s.id}"><img src="bilder/symbole/${s.id}.webp" alt=""><span>${s.name}</span></button>`).join("");
  $("sterne").innerHTML = [1, 16, 36].map((n) => `<button type="button" data-wert="${n}">${stern(n)}</button>`).join("");
  $("effekte-text").insertAdjacentHTML("afterbegin", stern(36));
  $("sortierung").insertAdjacentHTML("beforeend", SORTIERUNG.map(([wert, sym, text]) =>
    `<label><input type="radio" name="sortierung" value="${wert}">${bild(sym, "")}<span>${text}</span></label>`).join(""));
  $("kopf").innerHTML = `<td></td><th scope="col"><span class="nur-vorlesen">Trick</span></th>` +
    SPALTEN.map((s) => `<th scope="col" class="${s.k || ""}">${s.kopf}</th>`).join("");
  $("legende").innerHTML = SPALTEN.map((s) => `<li><span aria-hidden="true">${s.kopf}</span>${s.text}</li>`).join("");

  $("prophezeiungen").innerHTML = PROPHEZEIUNGEN.map((text, i) => `<li><img src="bilder/prophezeiungen/${i + 1}.webp" width="148" height="148" alt="" loading="lazy">${text}</li>`).join("");

  $("zauberer").innerHTML = SCHULEN.map((s) => `<section class="effekte"><h3><img src="bilder/symbole/${s.id}.webp" alt="">${s.name}</h3>
    <ul>${ZAUBERER.filter((p) => p.schule === s.id).map((p) => `<li><img src="bilder/zauberer/${p.id}.webp" alt="" loading="lazy">
      <div><h4>${p.name}</h4><p><em>${p.faehigkeit}:</em> ${p.text}</p></div></li>`).join("")}</ul></section>`).join("");

  const punkte = (texte) => `<ul>${texte.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  $("phasenansicht").innerHTML = `<section><h3>Phasen der Spielrunde</h3>
      <ol>${PHASEN.map((p) => `<li>${p}</li>`).join("")}</ol>
      <div class="rundenende"><div><h4>Ablauf am Ende der Runde</h4>${punkte(RUNDENENDE)}</div>
      <div><h4>Mit Erweiterung „Die Dunklen Gassen“</h4>${punkte(RUNDENENDE_GASSEN)}</div></div></section>
    <section><h3>Endwertung</h3><div class="wertungen">${ENDWERTUNG.map((w) => `<div class="wertung"><img src="bilder/wertung/${w.id}.webp" alt="">
      <div><h4>${w.name}</h4><dl>${w.punkte.map(([was, ruhm]) => `<div><dt>${was}</dt><dd>${ruhm} Ruhm</dd></div>`).join("")}</dl></div></div>`).join("")}</div></section>`;

  // ---- Bedienung ----
  const beiKlick = (id, tun) => $(id).addEventListener("click", (e) => {
    const b = e.target.closest("[data-id],[data-wert]");
    if (b && !b.disabled) { tun(b.dataset.id ?? b.dataset.wert); zeigen(); }
  });
  beiKlick("werkstatt-raster", (r) => { z.eigene[r] = Math.min((z.eigene[r] || 0) + 1, 3); });
  beiKlick("werkstatt-faecher", (r) => { delete z.eigene[r]; });
  beiKlick("markt-raster", (r) => { if (z.markt[r]) delete z.markt[r]; else z.markt[r] = 1; });
  beiKlick("markt-faecher", (r) => { delete z.markt[r]; });
  // Mehrere Schulen und Ruhmstufen sind gleichzeitig wählbar, ein zweiter Klick wählt wieder ab.
  beiKlick("schulen", (s) => { z.schulen = umschalten(z.schulen, s); });
  beiKlick("sterne", (n) => { z.ruhmstufen = umschalten(z.ruhmstufen, +n); });
  $("nur-markt").addEventListener("change", (e) => { z.nurMarkt = e.target.checked; zeigen(); });
  $("effekte").addEventListener("change", (e) => { z.effekte = e.target.checked; z.phasen = false; zeigen(); });
  $("phasen").addEventListener("change", (e) => { z.phasen = e.target.checked; z.effekte = false; zeigen(); });
  $("sortierung").addEventListener("change", (e) => { z.sortierung = e.target.value; zeigen(); });

  const dialog = $("karte");
  function oeffnen(e) {
    const el = e.target.closest("[data-id]");
    if (!el) return;
    const t = ZAUBER.find((x) => x.id === el.dataset.id);
    $("karte-bild").src = `bilder/karten/${t.id}.webp`;
    $("karte-bild").alt = `Trickkarte ${t.name}`;
    $("karte-name").textContent = t.name;
    $("karte-bonus").textContent = t.bonus || "";
    dialog.showModal();
  }
  $("zeilen").addEventListener("click", oeffnen);
  $("effektansicht").addEventListener("click", oeffnen);
  $("karte-zu").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  zeigen();
}
