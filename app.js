(function () {
  "use strict";

  var STORE_KEY = "herbarium.v1";
  var NS = "http://www.w3.org/2000/svg";
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var FAMILIES = ["Rosaceae", "Asteraceae", "Apiaceae", "Lamiaceae", "Orchidaceae", "Papaveraceae", "Primulaceae", "Plantaginaceae", "Araliaceae"];
  var FAMILY_FORM = {
    Rosaceae: "rose",
    Asteraceae: "daisy",
    Apiaceae: "umbel",
    Lamiaceae: "spike",
    Orchidaceae: "orchid",
    Papaveraceae: "poppy",
    Primulaceae: "umbel",
    Plantaginaceae: "bell",
    Araliaceae: "ivy"
  };
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var $ = function (id) { return document.getElementById(id); };

  var SEEDS = [
    {
      id: "rosa-canina", plate: "041", latin: "Rosa canina L.", common: "Dog Rose", family: "Rosaceae", season: "Summer",
      form: "rose", locality: "Hedgerow below Wytham Wood, Berkshire", date: "1887-06-14", collector: "E. M. Hartley",
      habitat: "Hedgerow, clay soil", favorite: true, mounted: true,
      notes: "Petals faded to a paper pink; hips beginning to swell. Gathered from a hedge already past its best."
    },
    {
      id: "bellis-perennis", plate: "012", latin: "Bellis perennis L.", common: "Lawn Daisy", family: "Asteraceae", season: "Spring",
      form: "daisy", locality: "Meadow at Long Crendon, Buckinghamshire", date: "1891-05-03", collector: "A. Pemberton",
      habitat: "Short turf, damp loam", favorite: false, mounted: true,
      notes: "A lawn specimen, pressed small. The ray florets had closed for the evening when gathered."
    },
    {
      id: "daucus-carota", plate: "067", latin: "Daucus carota L.", common: "Wild Carrot", family: "Apiaceae", season: "Summer",
      form: "umbel", locality: "Chalk down, Inkpen Beacon, Berkshire", date: "1884-07-27", collector: "H. J. Mowbray",
      habitat: "Dry chalk grassland", favorite: true, mounted: true,
      notes: "The umbel is nearly flat in life; pressed, the rays fold inward like the ribs of a fan."
    },
    {
      id: "digitalis-purpurea", plate: "088", latin: "Digitalis purpurea L.", common: "Foxglove", family: "Plantaginaceae", season: "Summer",
      form: "bell", locality: "Clearing in Ashdown Forest, Sussex", date: "1893-06-21", collector: "E. M. Hartley",
      habitat: "Light acid soil, coppice clearing", favorite: false, mounted: true,
      notes: "Only the upper raceme could be pressed. The bells collapse to flat purple ribbons under weight."
    },
    {
      id: "lamium-purpureum", plate: "103", latin: "Lamium purpureum L.", common: "Red Dead-nettle", family: "Lamiaceae", season: "Spring",
      form: "spike", locality: "Roadside bank at Faringdon, Berkshire", date: "1889-04-09", collector: "C. L. Vane",
      habitat: "Disturbed roadside, sunny bank", favorite: false, mounted: true,
      notes: "A modest plant, included for the whorled leaves. The square stem is plainly visible on the sheet."
    },
    {
      id: "orchis-mascula", plate: "034", latin: "Orchis mascula (L.) L.", common: "Early Purple Orchid", family: "Orchidaceae", season: "Spring",
      form: "orchid", locality: "Copt Heath, Warwickshire", date: "1879-05-02", collector: "H. J. Mowbray",
      habitat: "Old pasture over gravel", favorite: true, mounted: true,
      notes: "The earliest orchid of the season here. Tubers retained; the lip is spotted with a fine ink."
    },
    {
      id: "papaver-rhoeas", plate: "076", latin: "Papaver rhoeas L.", common: "Common Poppy", family: "Papaveraceae", season: "Summer",
      form: "poppy", locality: "Cornfield near Dorchester, Oxfordshire", date: "1896-08-18", collector: "A. Pemberton",
      habitat: "Arable field margin", favorite: false, mounted: false,
      notes: "Colour lost almost entirely within a season. Kept unmounted for comparison with the fresher sheet."
    },
    {
      id: "hedera-helix", plate: "055", latin: "Hedera helix L.", common: "Common Ivy", family: "Araliaceae", season: "Winter",
      form: "ivy", locality: "Old wall, Christ Church, Oxford", date: "1881-12-11", collector: "C. L. Vane",
      habitat: "Mortared wall, north aspect", favorite: false, mounted: true,
      notes: "Gathered after the first hard frost. The lobed leaves are more angular on the flowering stems."
    },
    {
      id: "primula-veris", plate: "091", latin: "Primula veris L.", common: "Cowslip", family: "Primulaceae", season: "Spring",
      form: "umbel", locality: "Water meadow at Binsey, Oxfordshire", date: "1890-04-28", collector: "E. M. Hartley",
      habitat: "Damp alluvial meadow", favorite: false, mounted: true,
      notes: "A clump of three stems, the tallest bent to fit the sheet. Scent noted on the field slip, now lost."
    },
    {
      id: "crataegus-monogyna", plate: "023", latin: "Crataegus monogyna Jacq.", common: "Hawthorn", family: "Rosaceae", season: "Autumn",
      form: "berry", locality: "Quickset hedge at Elsfield, Oxfordshire", date: "1886-09-05", collector: "H. J. Mowbray",
      habitat: "Laid hedge, limestone soil", favorite: true, mounted: true,
      notes: "Haws darkening; a few leaves already turned. The thorn on the lower stem is preserved."
    },
    {
      id: "achillea-millefolium", plate: "109", latin: "Achillea millefolium L.", common: "Yarrow", family: "Asteraceae", season: "Summer",
      form: "umbel", locality: "Port Meadow, Oxford", date: "1892-07-30", collector: "A. Pemberton",
      habitat: "Grazed flood meadow", favorite: false, mounted: true,
      notes: "The finely divided leaves dry to a fern-like lace. A single white corymb remains."
    },
    {
      id: "prunella-vulgaris", plate: "047", latin: "Prunella vulgaris L.", common: "Selfheal", family: "Lamiaceae", season: "Summer",
      form: "spike", locality: "Cumnor Hill, Berkshire", date: "1888-08-12", collector: "C. L. Vane",
      habitat: "Grassy verge, chalky soil", favorite: false, mounted: true,
      notes: "Found beside the lane in some quantity. The compact head is a deep, dusty violet."
    }
  ];

  var state = loadState();
  var notesTimer = 0;
  var announceTimer = 0;

  var specimenIndex = $("specimenIndex");
  var searchInput = $("searchInput");
  var seasonFilter = $("seasonFilter");
  var familyDrawers = $("familyDrawers");
  var fieldNotes = $("fieldNotes");
  var addForm = $("addForm");
  var addDate = $("addDate");
  var formMessage = $("formMessage");
  var live = $("live");

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function slug(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function isoToday() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function formatDate(iso) {
    var parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    var month = MONTHS[Number(parts[1]) - 1] || "";
    return Number(parts[2]) + " " + month + " " + parts[0];
  }

  function normaliseSpecimen(raw) {
    if (!raw || typeof raw !== "object") return null;
    var latin = typeof raw.latin === "string" ? raw.latin.trim().slice(0, 60) : "";
    if (!latin) return null;
    var date = /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "1880-01-01";
    var plate = String(raw.plate == null ? "" : raw.plate).replace(/[^0-9]/g, "").slice(-4);
    plate = plate ? plate.padStart(3, "0") : "000";
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id : slug(latin) + "-" + plate,
      plate: plate,
      latin: latin,
      common: typeof raw.common === "string" ? raw.common.trim().slice(0, 40) : "Unrecorded",
      family: FAMILIES.indexOf(raw.family) >= 0 ? raw.family : "Asteraceae",
      season: SEASONS.indexOf(raw.season) >= 0 ? raw.season : "Summer",
      form: ["rose", "daisy", "umbel", "spike", "bell", "orchid", "poppy", "berry", "ivy"].indexOf(raw.form) >= 0 ? raw.form : "daisy",
      locality: typeof raw.locality === "string" ? raw.locality.trim().slice(0, 80) : "Unrecorded locality",
      date: date,
      collector: typeof raw.collector === "string" ? raw.collector.trim().slice(0, 40) : "Anon.",
      habitat: typeof raw.habitat === "string" ? raw.habitat.trim().slice(0, 60) : "Unrecorded habitat",
      notes: typeof raw.notes === "string" ? raw.notes.slice(0, 700) : "",
      favorite: Boolean(raw.favorite),
      mounted: raw.mounted !== false
    };
  }

  function defaultState() {
    return {
      specimens: SEEDS.map(function (item) { return Object.assign({}, item); }),
      selectedId: SEEDS[0].id,
      family: "all",
      season: "all",
      query: ""
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      var specimens = Array.isArray(parsed.specimens) ? parsed.specimens.map(normaliseSpecimen).filter(Boolean) : [];
      if (!specimens.length) return defaultState();
      var sorted = specimens.slice().sort(function (a, b) { return a.latin.localeCompare(b.latin); });
      var selectedId = specimens.some(function (item) { return item.id === parsed.selectedId; }) ? parsed.selectedId : sorted[0].id;
      var family = parsed.family === "all" || FAMILIES.indexOf(parsed.family) >= 0 ? parsed.family : "all";
      var season = parsed.season === "all" || SEASONS.indexOf(parsed.season) >= 0 ? parsed.season : "all";
      var query = typeof parsed.query === "string" ? parsed.query.slice(0, 80) : "";
      return { specimens: specimens, selectedId: selectedId, family: family, season: season, query: query };
    } catch (error) {
      return defaultState();
    }
  }

  function saveNow() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      return;
    }
  }

  function announce(message) {
    window.clearTimeout(announceTimer);
    live.textContent = message;
    announceTimer = window.setTimeout(function () {
      live.textContent = "";
    }, 5000);
  }

  function selectedSpecimen() {
    return state.specimens.find(function (item) { return item.id === state.selectedId; }) || null;
  }

  function sortedSpecimens() {
    return state.specimens.slice().sort(function (a, b) { return a.latin.localeCompare(b.latin); });
  }

  function matchesFilters(item) {
    if (state.family !== "all" && item.family !== state.family) return false;
    if (state.season !== "all" && item.season !== state.season) return false;
    var query = state.query.trim().toLowerCase();
    if (!query) return true;
    var haystack = [item.latin, item.common, item.family, item.locality, item.collector, item.plate, item.season].join(" ").toLowerCase();
    return haystack.indexOf(query) >= 0;
  }

  function renderIndex() {
    var all = state.specimens;
    var filtered = sortedSpecimens().filter(matchesFilters);
    var total = all.length;
    $("indexCount").textContent = filtered.length === total ? total + " sheets" : filtered.length + " of " + total + " sheets";
    $("favouriteCount").textContent = String(all.filter(function (item) { return item.favorite; }).length);
    $("filterNote").textContent = (state.family === "all" ? "All drawers" : state.family) + " · " + (state.season === "all" ? "all seasons" : state.season);
    $("clearFilters").hidden = state.family === "all" && state.season === "all" && !state.query.trim();
    specimenIndex.innerHTML = "";

    filtered.forEach(function (item) {
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "index-row";
      button.dataset.id = item.id;
      button.setAttribute("aria-pressed", item.id === state.selectedId ? "true" : "false");
      button.setAttribute("aria-label", item.latin + ", " + item.common + ", " + item.family + ", plate " + item.plate + (item.favorite ? ", starred" : ""));

      var plate = document.createElement("span");
      plate.className = "index-plate";
      plate.textContent = item.plate;

      var body = document.createElement("span");
      body.className = "index-body";
      var latin = document.createElement("span");
      latin.className = "index-latin";
      latin.textContent = item.latin;
      var meta = document.createElement("span");
      meta.className = "index-meta";
      meta.textContent = item.family + " · " + item.season;
      body.append(latin, meta);

      var star = document.createElement("span");
      star.className = "index-star";
      star.setAttribute("aria-hidden", "true");
      star.textContent = item.favorite ? "★" : "";

      button.append(plate, body, star);
      li.appendChild(button);
      specimenIndex.appendChild(li);
    });

    $("indexEmpty").hidden = filtered.length !== 0;
    $("footerCount").textContent = String(total);
  }

  function renderSheet() {
    var item = selectedSpecimen();
    if (!item) return;
    $("sheetPlate").textContent = "PL. " + item.plate;
    $("sheetSeason").textContent = item.season;
    $("sheetLatin").textContent = item.latin;
    $("sheetCommon").textContent = item.common;
    $("sheetFamily").textContent = item.family;
    $("sheetLocality").textContent = item.locality;
    $("sheetDate").textContent = formatDate(item.date);
    $("sheetCollector").textContent = item.collector;
    $("sheetHabitat").textContent = item.habitat;
    $("sheetDet").textContent = item.collector;
    $("sheetAcc").textContent = item.date.slice(0, 4) + "/" + item.plate;
    $("sheetRef").textContent = "PL. " + item.plate;
    $("sheetFolio").textContent = "fol. " + item.plate;
    $("sheetScript").textContent = item.locality.split(",")[0] + " · " + item.date.slice(0, 4);
    $("recordFamily").textContent = item.family;
    $("recordSeason").textContent = item.season;
    $("recordLocality").textContent = item.locality;
    $("recordDate").textContent = formatDate(item.date);
    $("recordCollector").textContent = item.collector;
    $("recordHabitat").textContent = item.habitat;
    $("mountStamp").hidden = !item.mounted;
    $("sheetStar").hidden = !item.favorite;
    fieldNotes.value = item.notes;
    $("favBtn").setAttribute("aria-pressed", item.favorite ? "true" : "false");
    $("favBtn").textContent = (item.favorite ? "★" : "☆") + " Favourite";
    $("mountBtn").setAttribute("aria-pressed", item.mounted ? "true" : "false");
    $("mountBtn").textContent = item.mounted ? "Mounted" : "Unmounted";
    $("plantTitle").textContent = "Pressed specimen of " + item.latin + ", " + item.common;
    $("plantSvg").setAttribute("aria-label", "Pressed specimen of " + item.latin + ", " + item.common);
    drawPlant(item);
  }

  function renderAll() {
    renderIndex();
    renderSheet();
  }

  function renderDrawers() {
    familyDrawers.innerHTML = "";
    var entries = [{ id: "all", label: "All drawers", count: state.specimens.length }];
    FAMILIES.forEach(function (family) {
      var count = state.specimens.filter(function (item) { return item.family === family; }).length;
      entries.push({ id: family, label: family, count: count });
    });
    entries.forEach(function (entry) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "drawer";
      button.dataset.family = entry.id;
      button.setAttribute("aria-pressed", state.family === entry.id ? "true" : "false");
      button.setAttribute("aria-label", "Filter by " + entry.label + ", " + entry.count + " sheets");
      var label = document.createElement("span");
      label.className = "drawer-label";
      label.textContent = entry.label;
      var count = document.createElement("span");
      count.className = "drawer-count";
      count.textContent = pad(entry.count);
      button.append(label, count);
      familyDrawers.appendChild(button);
    });
  }

  function updateDrawerStates() {
    Array.prototype.forEach.call(familyDrawers.querySelectorAll("button[data-family]"), function (button) {
      button.setAttribute("aria-pressed", button.dataset.family === state.family ? "true" : "false");
    });
  }

  function updateSeasonStates() {
    Array.prototype.forEach.call(seasonFilter.querySelectorAll("button[data-season]"), function (button) {
      button.setAttribute("aria-pressed", button.dataset.season === state.season ? "true" : "false");
    });
  }

  function clearAllFilters() {
    state.family = "all";
    state.season = "all";
    state.query = "";
    searchInput.value = "";
    updateSeasonStates();
    updateDrawerStates();
    saveNow();
    renderIndex();
    announce("All filters cleared. The whole cabinet is open.");
  }

  function nextPlate() {
    var max = state.specimens.reduce(function (top, item) {
      return Math.max(top, parseInt(item.plate, 10) || 0);
    }, 0);
    return String(max + 1).padStart(3, "0");
  }

  specimenIndex.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-id]");
    if (!button) return;
    if (!state.specimens.some(function (item) { return item.id === button.dataset.id; })) return;
    window.clearTimeout(notesTimer);
    state.selectedId = button.dataset.id;
    saveNow();
    renderSheet();
    renderIndex();
    var active = specimenIndex.querySelector('[data-id="' + state.selectedId + '"]');
    if (active) active.focus();
    announce(selectedSpecimen().latin + " laid on the table.");
  });

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value.slice(0, 80);
    saveNow();
    renderIndex();
  });

  seasonFilter.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-season]");
    if (!button) return;
    state.season = button.dataset.season;
    updateSeasonStates();
    saveNow();
    renderIndex();
    announce(state.season === "all" ? "Showing every season." : "Filtered to " + state.season + ".");
  });

  familyDrawers.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-family]");
    if (!button) return;
    state.family = button.dataset.family;
    updateDrawerStates();
    saveNow();
    renderIndex();
    announce(state.family === "all" ? "All cabinet drawers open." : state.family + " drawer pulled.");
  });

  $("clearFilters").addEventListener("click", clearAllFilters);
  $("emptyReset").addEventListener("click", clearAllFilters);

  $("favBtn").addEventListener("click", function () {
    var item = selectedSpecimen();
    if (!item) return;
    item.favorite = !item.favorite;
    saveNow();
    renderSheet();
    renderIndex();
    announce(item.latin + (item.favorite ? " starred." : " removed from favourites."));
  });

  $("mountBtn").addEventListener("click", function () {
    var item = selectedSpecimen();
    if (!item) return;
    item.mounted = !item.mounted;
    saveNow();
    renderSheet();
    announce(item.latin + (item.mounted ? " mounted in the cabinet." : " left unmounted."));
  });

  fieldNotes.addEventListener("input", function () {
    var item = selectedSpecimen();
    if (!item) return;
    item.notes = fieldNotes.value.slice(0, 700);
    $("notesStatus").textContent = "Ink is still wet…";
    window.clearTimeout(notesTimer);
    notesTimer = window.setTimeout(function () {
      saveNow();
      $("notesStatus").textContent = "Saved to the archive ledger.";
    }, 380);
  });

  $("newSpecimenBtn").addEventListener("click", function () {
    var expanded = $("newSpecimenBtn").getAttribute("aria-expanded") === "true";
    $("newSpecimenBtn").setAttribute("aria-expanded", expanded ? "false" : "true");
    addForm.hidden = expanded;
    formMessage.textContent = "";
    if (!expanded) {
      if (!addDate.value) addDate.value = isoToday();
      $("addLatin").focus();
    }
  });

  addForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var latin = $("addLatin").value.trim().replace(/\s+/g, " ");
    var locality = $("addLocality").value.trim().replace(/\s+/g, " ");
    if (!latin) {
      formMessage.textContent = "A Latin binomial is required before a sheet can be entered.";
      $("addLatin").focus();
      return;
    }
    if (!locality) {
      formMessage.textContent = "Record a locality for the label.";
      $("addLocality").focus();
      return;
    }
    var family = $("addFamily").value;
    var season = $("addSeason").value;
    var date = addDate.value || isoToday();
    var plate = nextPlate();
    var specimen = {
      id: "spec-" + Date.now().toString(36),
      plate: plate,
      latin: latin.slice(0, 60),
      common: $("addCommon").value.trim().slice(0, 40) || "Unrecorded",
      family: family,
      season: SEASONS.indexOf(season) >= 0 ? season : "Summer",
      form: FAMILY_FORM[family] || "daisy",
      locality: locality.slice(0, 80),
      date: date,
      collector: $("addCollector").value.trim().slice(0, 40) || "Anon.",
      habitat: $("addHabitat").value.trim().slice(0, 60) || "Unrecorded habitat",
      notes: $("addNotes").value.trim().slice(0, 400) || "Newly accessioned; determination to be confirmed.",
      favorite: false,
      mounted: true
    };
    state.specimens.push(specimen);
    state.selectedId = specimen.id;
    state.family = "all";
    state.season = "all";
    state.query = "";
    searchInput.value = "";
    updateSeasonStates();
    updateDrawerStates();
    saveNow();
    renderDrawers();
    updateDrawerStates();
    renderAll();
    formMessage.textContent = "Entered as PL. " + plate + ". The sheet is on the table.";
    addForm.reset();
    addDate.value = isoToday();
    $("newSpecimenBtn").setAttribute("aria-expanded", "false");
    addForm.hidden = true;
    announce(latin + " accessioned as plate " + plate + ".");
  });

  addForm.addEventListener("reset", function () {
    window.setTimeout(function () {
      addDate.value = isoToday();
    }, 0);
  });

  function svgEl(tag, attrs) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function hashString(value) {
    var hash = 2166136261;
    for (var i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function makeRandom(seed) {
    var value = seed || 123456789;
    return function () {
      value ^= value << 13;
      value ^= value >>> 17;
      value ^= value << 5;
      value >>>= 0;
      return value / 4294967296;
    };
  }

  function num(value) {
    return Number(value.toFixed(1));
  }

  var FLOWER_COLOURS = {
    rose: ["#a97a70", "#c09383"],
    daisy: ["#cfbd8b", "#a9853e"],
    umbel: ["#d6cbaa", "#b3a171"],
    spike: ["#8d7d97", "#b1a3b6"],
    bell: ["#8b7896", "#b29db9"],
    orchid: ["#927b9a", "#bca8bf"],
    poppy: ["#a95a4c", "#c37a68"],
    berry: ["#9a4c3c", "#b5664f"],
    ivy: ["#6c7c65", "#87937b"]
  };

  function drawLeaf(parent, x, y, angle, scale, rand) {
    var dried = rand() < 0.17;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ") rotate(" + num(angle) + ") scale(" + num(scale) + ")" });
    var blade = svgEl("path", {
      d: "M0 0 C 16 -12 42 -16 78 0 C 42 16 16 12 0 0 Z",
      fill: dried ? "#8a6a45" : "#315340",
      opacity: dried ? "0.68" : "0.82"
    });
    var vein = svgEl("path", {
      d: "M3 0 C 26 2 52 2 75 0",
      fill: "none",
      stroke: "#e9dfc6",
      "stroke-width": "0.7",
      opacity: "0.5"
    });
    var sideVeinA = svgEl("path", {
      d: "M26 0 L 42 -6 M46 0 L 60 -5 M29 0 L 42 6",
      fill: "none",
      stroke: "#e9dfc6",
      "stroke-width": "0.5",
      opacity: "0.35"
    });
    group.append(blade, vein, sideVeinA);
    parent.appendChild(group);
  }

  function drawIvyLeaf(parent, x, y, angle, scale, rand) {
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ") rotate(" + num(angle) + ") scale(" + num(scale) + ")" });
    var blade = svgEl("path", {
      d: "M0 0 C 10 -8 22 -13 29 -4 C 38 -13 51 -6 44 5 C 55 13 43 26 30 20 C 33 32 18 35 12 24 C 3 33 -9 24 0 14 C -13 16 -14 2 0 0 Z",
      fill: rand() < 0.2 ? "#8a6a45" : "#315340",
      opacity: "0.8"
    });
    var veins = svgEl("path", {
      d: "M0 0 L 30 -4 M0 0 L 12 22 M0 0 L 42 6",
      fill: "none",
      stroke: "#e9dfc6",
      "stroke-width": "0.6",
      opacity: "0.4"
    });
    group.append(blade, veins);
    parent.appendChild(group);
  }

  function drawBud(parent, x, y, colour, rand) {
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ") rotate(" + num(-18 + rand() * 36) + ")" });
    var sepals = svgEl("path", {
      d: "M0 0 C -8 8 -8 18 0 22 C 8 18 8 8 0 0 Z",
      fill: "#315340",
      opacity: "0.75"
    });
    var tip = svgEl("ellipse", {
      cx: "0",
      cy: "-4",
      rx: "7",
      ry: "13",
      fill: colour,
      opacity: "0.65"
    });
    group.append(sepals, tip);
    parent.appendChild(group);
  }

  function drawRose(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.rose;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    for (var i = 0; i < 6; i += 1) {
      group.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-18",
        rx: "15",
        ry: "25",
        fill: colours[0],
        opacity: "0.55",
        transform: "rotate(" + i * 60 + ")"
      }));
    }
    for (var j = 0; j < 4; j += 1) {
      group.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-9",
        rx: "8",
        ry: "14",
        fill: colours[1],
        opacity: "0.62",
        transform: "rotate(" + (j * 90 + 30) + ")"
      }));
    }
    group.appendChild(svgEl("circle", { cx: "0", cy: "0", r: "6", fill: "#6f4c43", opacity: "0.75" }));
    group.appendChild(svgEl("path", {
      d: "M-3 -4 C 2 -2 3 2 0 4 M-6 2 C -3 4 1 4 4 2",
      fill: "none",
      stroke: "#e3cfb2",
      "stroke-width": "0.7",
      opacity: "0.6"
    }));
    var sepals = svgEl("g", { opacity: "0.7" });
    [-40, -15, 15, 40].forEach(function (angle) {
      sepals.appendChild(svgEl("path", {
        d: "M0 4 C -2 16 0 22 2 25",
        fill: "none",
        stroke: "#315340",
        "stroke-width": "2",
        transform: "rotate(" + angle + ")"
      }));
    });
    group.appendChild(sepals);
    parent.appendChild(group);
  }

  function drawDaisy(parent, x, y, scale, rand) {
    var colours = FLOWER_COLOURS.daisy;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ") scale(" + num(scale) + ")" });
    for (var i = 0; i < 14; i += 1) {
      group.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-22",
        rx: "5.5",
        ry: "19",
        fill: colours[0],
        opacity: "0.7",
        transform: "rotate(" + (i * 360 / 14) + ")"
      }));
    }
    group.appendChild(svgEl("circle", { cx: "0", cy: "0", r: "10", fill: colours[1], opacity: "0.88" }));
    group.appendChild(svgEl("circle", { cx: "0", cy: "0", r: "4", fill: "#6f5a2c", opacity: "0.7" }));
    parent.appendChild(group);
  }

  function drawUmbel(parent, x, y, scale, rand) {
    var colours = FLOWER_COLOURS.umbel;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ") scale(" + num(scale) + ")" });
    for (var i = 0; i < 9; i += 1) {
      var angle = -Math.PI + 0.35 + i * (Math.PI - 0.7) / 8;
      var ex = Math.cos(angle) * 44;
      var ey = Math.sin(angle) * 44;
      group.appendChild(svgEl("line", {
        x1: "0",
        y1: "0",
        x2: num(ex),
        y2: num(ey),
        stroke: "#315340",
        "stroke-width": "0.9",
        opacity: "0.7"
      }));
      group.appendChild(svgEl("circle", {
        cx: num(ex),
        cy: num(ey),
        r: "4.2",
        fill: colours[0],
        stroke: "#315340",
        "stroke-width": "0.6",
        opacity: "0.9"
      }));
      group.appendChild(svgEl("circle", {
        cx: num(ex + 3),
        cy: num(ey - 2),
        r: "2",
        fill: "#f3ecd8",
        opacity: "0.8"
      }));
      group.appendChild(svgEl("circle", {
        cx: num(ex - 2),
        cy: num(ey + 2),
        r: "1.6",
        fill: "#f3ecd8",
        opacity: "0.7"
      }));
    }
    var bracts = svgEl("path", {
      d: "M-20 6 C -10 18 10 18 20 6",
      fill: "none",
      stroke: "#315340",
      "stroke-width": "1.4",
      opacity: "0.7"
    });
    group.appendChild(bracts);
    parent.appendChild(group);
  }

  function drawSpike(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.spike;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    for (var i = 0; i < 10; i += 1) {
      var side = i % 2 === 0 ? 1 : -1;
      var cy = -i * 8;
      group.appendChild(svgEl("ellipse", {
        cx: num(side * 4),
        cy: cy,
        rx: "6",
        ry: "9",
        fill: colours[i % 2],
        opacity: "0.6",
        transform: "rotate(" + side * 24 + " " + side * 4 + " " + cy + ")"
      }));
      group.appendChild(svgEl("circle", {
        cx: num(side * 2),
        cy: num(cy - 1),
        r: "1.2",
        fill: "#efe6ce",
        opacity: "0.8"
      }));
      group.appendChild(svgEl("path", {
        d: "M0 " + cy + " q " + side * 11 + " -3 " + side * 16 + " -9",
        fill: "none",
        stroke: "#315340",
        "stroke-width": "0.7",
        opacity: "0.55"
      }));
    }
    group.appendChild(svgEl("circle", { cx: "0", cy: "-82", r: "3", fill: colours[1], opacity: "0.7" }));
    parent.appendChild(group);
  }

  function drawBell(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.bell;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    for (var i = 0; i < 4; i += 1) {
      var side = i % 2 === 0 ? -1 : 1;
      var bx = side * (14 + rand() * 8);
      var by = i * 31;
      group.appendChild(svgEl("path", {
        d: "M0 0 Q " + num(bx / 2) + " " + num(by - 6) + " " + num(bx) + " " + by,
        fill: "none",
        stroke: "#315340",
        "stroke-width": "0.9",
        opacity: "0.65"
      }));
      var bell = svgEl("g", { transform: "translate(" + num(bx) + " " + num(by) + ") rotate(" + side * 9 + ")" });
      bell.appendChild(svgEl("path", {
        d: "M-8 0 C -9 14 -6 25 0 29 C 6 25 9 14 8 0 Z",
        fill: colours[i % 2],
        opacity: "0.62"
      }));
      bell.appendChild(svgEl("path", {
        d: "M-7 25 C -4 30 4 30 7 25",
        fill: "none",
        stroke: "#e9dfc6",
        "stroke-width": "0.8",
        opacity: "0.55"
      }));
      bell.appendChild(svgEl("circle", { cx: "0", cy: "4", r: "1.3", fill: "#efe6ce", opacity: "0.7" }));
      group.appendChild(bell);
    }
    parent.appendChild(group);
  }

  function drawOrchid(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.orchid;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    for (var i = 0; i < 4; i += 1) {
      var cy = i * 23;
      var bloom = svgEl("g", { transform: "translate(" + num((i % 2 === 0 ? -5 : 5)) + " " + cy + ")" });
      bloom.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-8",
        rx: "5",
        ry: "11",
        fill: colours[0],
        opacity: "0.62"
      }));
      bloom.appendChild(svgEl("ellipse", {
        cx: "-8",
        cy: "1",
        rx: "9",
        ry: "4.5",
        fill: colours[1],
        opacity: "0.6",
        transform: "rotate(-28)"
      }));
      bloom.appendChild(svgEl("ellipse", {
        cx: "8",
        cy: "1",
        rx: "9",
        ry: "4.5",
        fill: colours[1],
        opacity: "0.6",
        transform: "rotate(28)"
      }));
      bloom.appendChild(svgEl("path", {
        d: "M0 2 C -5 12 0 18 3 19 C 7 14 5 6 0 2 Z",
        fill: colours[0],
        opacity: "0.8"
      }));
      bloom.appendChild(svgEl("circle", { cx: "0", cy: "5", r: "1.4", fill: "#e9dfc6", opacity: "0.8" }));
      group.appendChild(bloom);
      group.appendChild(svgEl("path", {
        d: "M" + num((i % 2 === 0 ? -5 : 5) + 8) + " " + num(cy + 3) + " q 9 3 12 9",
        fill: "none",
        stroke: "#315340",
        "stroke-width": "0.7",
        opacity: "0.55"
      }));
    }
    group.appendChild(svgEl("path", {
      d: "M0 6 C -14 2 -22 -4 -30 -14",
      fill: "none",
      stroke: "#315340",
      "stroke-width": "1.2",
      opacity: "0.7"
    }));
    parent.appendChild(group);
  }

  function drawPoppy(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.poppy;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    for (var i = 0; i < 4; i += 1) {
      group.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-20",
        rx: "24",
        ry: "33",
        fill: colours[i % 2],
        opacity: "0.55",
        transform: "rotate(" + (i * 90 + 12) + ")"
      }));
    }
    for (var j = 0; j < 18; j += 1) {
      var angle = (j / 18) * Math.PI * 2;
      group.appendChild(svgEl("line", {
        x1: num(Math.cos(angle) * 7),
        y1: num(Math.sin(angle) * 7),
        x2: num(Math.cos(angle) * 17),
        y2: num(Math.sin(angle) * 17),
        stroke: "#3a3529",
        "stroke-width": "0.6",
        opacity: "0.55"
      }));
      group.appendChild(svgEl("circle", {
        cx: num(Math.cos(angle) * 17),
        cy: num(Math.sin(angle) * 17),
        r: "1.1",
        fill: "#3a3529",
        opacity: "0.6"
      }));
    }
    group.appendChild(svgEl("circle", { cx: "0", cy: "0", r: "9", fill: "#6d5a3e", opacity: "0.85" }));
    group.appendChild(svgEl("circle", { cx: "0", cy: "0", r: "4", fill: "#3a3529", opacity: "0.7" }));
    parent.appendChild(group);
  }

  function drawBerryCluster(parent, x, y, rand) {
    var colours = FLOWER_COLOURS.berry;
    var group = svgEl("g", { transform: "translate(" + num(x) + " " + num(y) + ")" });
    var positions = [
      [0, 0], [-9, -7], [9, -6], [-13, 6], [2, 10], [14, 5], [-2, -15]
    ];
    positions.forEach(function (point, index) {
      group.appendChild(svgEl("circle", {
        cx: point[0],
        cy: point[1],
        r: "5",
        fill: colours[index % 2],
        opacity: "0.82"
      }));
      group.appendChild(svgEl("circle", {
        cx: point[0] - 1.5,
        cy: point[1] - 1.5,
        r: "1.2",
        fill: "#e9c6a6",
        opacity: "0.5"
      }));
    });
    group.appendChild(svgEl("path", {
      d: "M0 6 L 0 18",
      stroke: "#315340",
      "stroke-width": "1",
      opacity: "0.65"
    }));
    parent.appendChild(group);
  }

  function drawBasalLeaves(parent, x, y, rand) {
    var left = svgEl("g", { transform: "translate(" + num(x - 26) + " " + num(y) + ") rotate(-20)" });
    left.appendChild(svgEl("ellipse", { cx: "0", cy: "0", rx: "82", ry: "15", fill: "#315340", opacity: "0.65" }));
    left.appendChild(svgEl("path", { d: "M-72 0 H 68", stroke: "#e9dfc6", "stroke-width": "0.7", opacity: "0.4" }));
    var right = svgEl("g", { transform: "translate(" + num(x + 30) + " " + num(y + 8) + ") rotate(18)" });
    right.appendChild(svgEl("ellipse", { cx: "0", cy: "0", rx: "76", ry: "13", fill: "#315340", opacity: "0.6" }));
    right.appendChild(svgEl("path", { d: "M-66 0 H 62", stroke: "#e9dfc6", "stroke-width": "0.7", opacity: "0.4" }));
    parent.append(left, right);
  }

  function drawThorn(parent, x, y, side) {
    parent.appendChild(svgEl("path", {
      d: "M" + num(x) + " " + num(y) + " l " + side * 9 + " -5 l " + side * -3 + " 8 Z",
      fill: "#6f5638",
      opacity: "0.7"
    }));
  }

  function drawSideBranch(parent, x1, y1, x2, y2, form, rand) {
    var controlX = (x1 + x2) / 2 + (rand() - 0.5) * 26;
    var controlY = y1 - 28;
    parent.appendChild(svgEl("path", {
      d: "M" + num(x1) + " " + num(y1) + " Q " + num(controlX) + " " + num(controlY) + " " + num(x2) + " " + num(y2),
      fill: "none",
      stroke: "#315340",
      "stroke-width": "1.2",
      opacity: "0.75"
    }));
    drawLeaf(parent, x2, y2, x2 > x1 ? -42 : 222, 0.52 + rand() * 0.12, rand);
    if (form === "umbel") {
      drawUmbel(parent, x2, y2 - 12, 0.5, rand);
    } else if (form === "daisy") {
      drawDaisy(parent, x2, y2 - 10, 0.5, rand);
    } else if (form === "berry") {
      drawBerryCluster(parent, x2, y2 - 8, rand);
    } else if (form === "ivy") {
      drawIvyLeaf(parent, x2 + 6, y2 - 6, x2 > x1 ? -30 : 210, 0.7, rand);
      drawBerryCluster(parent, x2, y2 - 16, rand);
    } else if (form === "bell") {
      drawBell(parent, x2, y2 - 6, rand);
    } else if (form === "poppy") {
      drawBud(parent, x2, y2 - 6, FLOWER_COLOURS.poppy[0], rand);
    } else {
      drawBud(parent, x2, y2 - 4, FLOWER_COLOURS[form] ? FLOWER_COLOURS[form][0] : "#a97a70", rand);
    }
  }

  function drawPlant(specimen) {
    var art = $("plantArt");
    while (art.firstChild) art.removeChild(art.firstChild);
    var rand = makeRandom(hashString(specimen.id + "-" + specimen.plate + "-" + specimen.form));
    var group = svgEl("g", {});
    var baseX = 250 + rand() * 18;
    var baseY = 588;
    var topX = 248 + (rand() - 0.5) * 46;
    var topY = 108 + rand() * 32;
    var form = specimen.form;

    group.appendChild(svgEl("ellipse", {
      cx: "260",
      cy: "520",
      rx: "125",
      ry: "50",
      fill: "#9d6542",
      opacity: "0.05"
    }));

    var root = svgEl("path", {
      d: "M" + num(baseX) + " " + baseY + " q -14 5 -24 2 M" + num(baseX) + " " + baseY + " q 10 7 22 5 M" + num(baseX) + " " + baseY + " q -4 9 -10 12",
      fill: "none",
      stroke: "#8a6a45",
      "stroke-width": "0.9",
      opacity: "0.5"
    });
    group.appendChild(root);

    var stem = svgEl("path", {
      d: "M" + num(baseX) + " " + baseY + " C " + num(baseX - 26) + " " + num(410 + rand() * 30) + ", " + num(topX + 22) + " " + num(topY + 160) + ", " + num(topX) + " " + num(topY),
      fill: "none",
      stroke: "#2b4c3a",
      "stroke-width": "2.2",
      "stroke-linecap": "round",
      opacity: "0.86"
    });
    group.appendChild(stem);

    if (form === "rose" || form === "berry") {
      drawThorn(group, baseX - 6, 500, -1);
      drawThorn(group, baseX + 8, 400, 1);
    }

    if (form !== "orchid" && form !== "spike") {
      drawSideBranch(group, topX + 4, topY + 112, topX - 92, topY + 80, form, rand);
      drawSideBranch(group, topX - 2, topY + 168, topX + 88, topY + 135, form, rand);
    }

    var leafCount = 8 + Math.floor(rand() * 3);
    for (var i = 0; i < leafCount; i += 1) {
      var t = (i + 1) / (leafCount + 1);
      var y = baseY - 34 - t * (baseY - topY - 74);
      var x = baseX + (topX - baseX) * t + Math.sin(t * 8) * 7;
      var side = i % 2 === 0 ? 1 : -1;
      var angle = side > 0 ? -32 - rand() * 16 : 212 + rand() * 16;
      var scale = (0.6 + (1 - t) * 0.5) * (0.86 + rand() * 0.24);
      if (form === "ivy" && i > 2) {
        drawIvyLeaf(group, x, y, angle, scale, rand);
      } else {
        drawLeaf(group, x, y, angle, scale, rand);
      }
    }

    if (form === "daisy") {
      drawLeaf(group, baseX - 24, 566, 18, 1.22, rand);
      drawLeaf(group, baseX + 24, 570, 196, 1.15, rand);
      drawLeaf(group, baseX - 48, 580, -6, 1.05, rand);
    }

    if (form === "orchid") {
      drawBasalLeaves(group, baseX, 566, rand);
    }

    if (form === "ivy") {
      group.appendChild(svgEl("path", {
        d: "M" + num(baseX) + " " + num(baseY) + " C " + num(baseX + 90) + " 500, " + num(topX + 80) + " 360, " + num(topX + 140) + " 230",
        fill: "none",
        stroke: "#315340",
        "stroke-width": "1.3",
        opacity: "0.65"
      }));
      drawIvyLeaf(group, topX + 70, 380, 40, 0.72, rand);
      drawIvyLeaf(group, topX + 108, 300, -35, 0.62, rand);
      drawBerryCluster(group, topX + 140, 230, rand);
    }

    if (form === "rose") {
      drawRose(group, topX, topY, rand);
      drawBud(group, topX + 98, topY + 132, FLOWER_COLOURS.rose[0], rand);
    } else if (form === "daisy") {
      drawDaisy(group, topX, topY, 1, rand);
      drawBud(group, topX + 96, topY + 136, FLOWER_COLOURS.daisy[0], rand);
    } else if (form === "umbel") {
      drawUmbel(group, topX, topY, 1, rand);
    } else if (form === "spike") {
      drawSpike(group, topX, topY, rand);
    } else if (form === "bell") {
      drawBell(group, topX, topY, rand);
    } else if (form === "orchid") {
      drawOrchid(group, topX, topY, rand);
    } else if (form === "poppy") {
      drawPoppy(group, topX, topY, rand);
      drawBud(group, topX + 70, topY + 65, FLOWER_COLOURS.poppy[1], rand);
    } else if (form === "berry") {
      drawBerryCluster(group, topX, topY, rand);
      drawBerryCluster(group, topX - 92, topY + 80, rand);
      drawBerryCluster(group, topX + 88, topY + 135, rand);
    } else if (form === "ivy") {
      drawBerryCluster(group, topX, topY, rand);
    }

    if (rand() < 0.8) {
      drawLeaf(group, 382, 552, 34, 0.5, rand);
    }

    art.appendChild(group);
  }

  searchInput.value = state.query;
  addDate.value = isoToday();
  renderDrawers();
  updateDrawerStates();
  updateSeasonStates();
  renderAll();
  saveNow();

  window.addEventListener("beforeunload", function () {
    saveNow();
  });
})();
