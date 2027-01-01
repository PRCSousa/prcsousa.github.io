(function () {
  "use strict";

  // =========================================================================
  // Progressive Frosted Top Bar Scroll Fade
  // =========================================================================
  function initTopbarScroll() {
    var topbar = document.querySelector("[data-canto-topbar]");
    if (!topbar) return;

    var rafPending = false;
    var FADE_DIST = 72;

    function update() {
      rafPending = false;
      var y = Math.max(0, window.scrollY || window.pageYOffset || 0);
      var t = Math.min(1, y / FADE_DIST);
      var eased = t * t * (3 - 2 * t);
      topbar.style.setProperty("--topbar-opacity", eased.toFixed(3));
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Dynamic single-icon SVGs for Watch / Read nav & Library / Diary toggle
  var ICON_WATCH_TV =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="2" y="7" width="20" height="15" rx="2" ry="2"/>' +
    '<polyline points="17 2 12 7 7 2"/>' +
    "</svg>";

  var ICON_READ_BOOK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>' +
    '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' +
    "</svg>";

  var ICON_CALENDAR =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="3" y="4" width="18" height="18" rx="2"/>' +
    '<line x1="16" y1="2" x2="16" y2="6"/>' +
    '<line x1="8" y1="2" x2="8" y2="6"/>' +
    '<line x1="3" y1="10" x2="21" y2="10"/>' +
    "</svg>";

  var ICON_GRID =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="3" y="3" width="7" height="7"/>' +
    '<rect x="14" y="3" width="7" height="7"/>' +
    '<rect x="14" y="14" width="7" height="7"/>' +
    '<rect x="3" y="14" width="7" height="7"/>' +
    "</svg>";

  // =========================================================================
  // Bespoke Archival Artwork (Cinema 16:9 Stills & 2:3 Posters / Covers)
  // Artwork carries restrained Criterion-like color while chrome stays pure #0A0A0B
  // =========================================================================
  var svgUid = 0;

  function nextSvgId(prefix) {
    svgUid += 1;
    return prefix + "-" + svgUid;
  }

  function buildBannerSvg(artKey) {
    var g1 = nextSvgId("bn-g1");
    var g2 = nextSvgId("bn-g2");
    switch (artKey) {
      case "frieren":
        return (
          '<svg class="media-banner-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          "<defs>" +
          '<linearGradient id="' + g1 + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#19243b"/><stop offset="52%" stop-color="#324b69"/><stop offset="100%" stop-color="#5d6e7a"/>' +
          "</linearGradient>" +
          '<radialGradient id="' + g2 + '" cx="72%" cy="28%" r="42%">' +
          '<stop offset="0%" stop-color="#efe9d5" stop-opacity="0.82"/><stop offset="35%" stop-color="#9cb5c9" stop-opacity="0.28"/><stop offset="100%" stop-color="#19243b" stop-opacity="0"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<rect width="320" height="180" fill="url(#' + g1 + ')"/>' +
          '<rect width="320" height="180" fill="url(#' + g2 + ')"/>' +
          '<circle cx="230" cy="48" r="14" fill="#f4efe0" opacity="0.88"/>' +
          '<circle cx="64" cy="30" r="1.1" fill="#f4efe0" opacity="0.7"/>' +
          '<circle cx="118" cy="22" r="0.9" fill="#f4efe0" opacity="0.55"/>' +
          '<circle cx="164" cy="42" r="1.2" fill="#f4efe0" opacity="0.65"/>' +
          '<circle cx="276" cy="28" r="1" fill="#f4efe0" opacity="0.5"/>' +
          '<path d="M0 124 Q84 96 176 116 T320 106 L320 180 L0 180 Z" fill="#1d2b36" opacity="0.85"/>' +
          '<path d="M0 140 Q112 118 220 134 T320 126 L320 180 L0 180 Z" fill="#121c22"/>' +
          '<path d="M72 138 Q78 122 86 138" stroke="#9fb7c2" stroke-width="1" fill="none" opacity="0.35"/>' +
          '<path d="M242 130 Q254 110 264 132" stroke="#d8ceb5" stroke-width="1" fill="none" opacity="0.3"/>' +
          "</svg>"
        );
      case "severance":
        return (
          '<svg class="media-banner-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          "<defs>" +
          '<linearGradient id="' + g1 + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#17282b"/><stop offset="55%" stop-color="#223a3d"/><stop offset="100%" stop-color="#0f1b1d"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + g2 + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#dcebe5" stop-opacity="0.72"/><stop offset="100%" stop-color="#8bb3aa" stop-opacity="0"/>' +
          "</linearGradient>" +
          "</defs>" +
          '<rect width="320" height="180" fill="url(#' + g1 + ')"/>' +
          '<polygon points="0,0 128,62 128,118 0,180" fill="#1b3033"/>' +
          '<polygon points="320,0 192,62 192,118 320,180" fill="#192d30"/>' +
          '<polygon points="128,62 192,62 192,118 128,118" fill="#112022"/>' +
          '<polygon points="94,0 226,0 174,62 146,62" fill="url(#' + g2 + ')"/>' +
          '<line x1="0" y1="0" x2="128" y2="62" stroke="#7aa39d" stroke-opacity="0.22" stroke-width="1"/>' +
          '<line x1="320" y1="0" x2="192" y2="62" stroke="#7aa39d" stroke-opacity="0.22" stroke-width="1"/>' +
          '<line x1="0" y1="180" x2="128" y2="118" stroke="#7aa39d" stroke-opacity="0.18" stroke-width="1"/>' +
          '<line x1="320" y1="180" x2="192" y2="118" stroke="#7aa39d" stroke-opacity="0.18" stroke-width="1"/>' +
          '<rect x="136" y="70" width="48" height="42" fill="#0d1719" stroke="#78a49c" stroke-opacity="0.25"/>' +
          '<rect x="150" y="76" width="20" height="3" fill="#dfece7" opacity="0.72"/>' +
          '<rect x="142" y="22" width="36" height="4" fill="#eef5f2" opacity="0.78"/>' +
          "</svg>"
        );
      case "mood":
        return (
          '<svg class="media-banner-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          "<defs>" +
          '<linearGradient id="' + g1 + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#3a1216"/><stop offset="48%" stop-color="#5d211b"/><stop offset="100%" stop-color="#1d1812"/>' +
          "</linearGradient>" +
          '<radialGradient id="' + g2 + '" cx="68%" cy="38%" r="50%">' +
          '<stop offset="0%" stop-color="#f2be6b" stop-opacity="0.75"/><stop offset="45%" stop-color="#b95a2a" stop-opacity="0.28"/><stop offset="100%" stop-color="#2b0d10" stop-opacity="0"/>' +
          "</radialGradient>" +
          "</defs>" +
          '<rect width="320" height="180" fill="url(#' + g1 + ')"/>' +
          '<rect width="320" height="180" fill="url(#' + g2 + ')"/>' +
          '<rect x="0" y="0" width="76" height="180" fill="#22090c" opacity="0.7"/>' +
          '<line x1="76" y1="0" x2="76" y2="180" stroke="#e4a95e" stroke-opacity="0.24" stroke-width="1"/>' +
          '<line x1="158" y1="0" x2="158" y2="180" stroke="#0d0808" stroke-opacity="0.35" stroke-width="8"/>' +
          '<circle cx="218" cy="64" r="18" fill="#f7cb7c" opacity="0.32"/>' +
          '<circle cx="218" cy="64" r="7" fill="#fce1a8" opacity="0.78"/>' +
          '<line x1="192" y1="14" x2="186" y2="112" stroke="#f5d59c" stroke-opacity="0.16" stroke-width="1"/>' +
          '<line x1="252" y1="6" x2="246" y2="122" stroke="#f5d59c" stroke-opacity="0.14" stroke-width="1"/>' +
          '<line x1="120" y1="20" x2="115" y2="108" stroke="#f5d59c" stroke-opacity="0.12" stroke-width="1"/>' +
          "</svg>"
        );
      default:
        return (
          '<svg class="media-banner-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          '<rect width="320" height="180" fill="#18191d"/>' +
          "</svg>"
        );
    }
  }

  function buildPosterSvg(palette, shortTitle, subLabel) {
    var bg1 = palette[0];
    var bg2 = palette[1];
    var accent = palette[2];
    var safeTitle = escapeHtml(shortTitle);
    var safeSub = escapeHtml(subLabel || "");
    var gradId = nextSvgId("pg-" + palette[3]);
    var radId = nextSvgId("pr-" + palette[3]);
    return (
      '<svg viewBox="0 0 120 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="0.8" y2="1">' +
      '<stop offset="0%" stop-color="' + bg1 + '"/><stop offset="100%" stop-color="' + bg2 + '"/>' +
      "</linearGradient>" +
      '<radialGradient id="' + radId + '" cx="65%" cy="32%" r="60%">' +
      '<stop offset="0%" stop-color="' + accent + '" stop-opacity="0.45"/><stop offset="100%" stop-color="' + bg2 + '" stop-opacity="0"/>' +
      "</radialGradient>" +
      "</defs>" +
      '<rect width="120" height="180" fill="url(#' + gradId + ')"/>' +
      '<rect width="120" height="180" fill="url(#' + radId + ')"/>' +
      '<circle cx="76" cy="54" r="24" fill="' + accent + '" opacity="0.22"/>' +
      '<line x1="12" y1="126" x2="108" y2="126" stroke="#ecece8" stroke-opacity="0.16" stroke-width="0.8"/>' +
      '<text x="12" y="144" fill="#ecece8" fill-opacity="0.9" font-family="Newsreader, Georgia, serif" font-size="13">' + safeTitle + "</text>" +
      '<text x="12" y="159" fill="#ecece8" fill-opacity="0.52" font-family="Inter, sans-serif" font-size="8.5">' + safeSub + "</text>" +
      "</svg>"
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // Interactive Canto Phone Preview State & Data
  // =========================================================================
  var ITEMS = [
    // Watch realm
    {
      id: "frieren",
      realm: "watch",
      medium: "anime",
      mediumLabel: "Anime",
      title: "Frieren: Beyond Journey\u2019s End",
      shortTitle: "Frieren",
      year: 2023,
      status: "in_progress",
      progress: 14,
      total: 28,
      rating: 9,
      favorite: true,
      artKey: "frieren",
      palette: ["#1c2a42", "#0f1621", "#d9d2be", "fr"],
      recentOrder: 1
    },
    {
      id: "severance",
      realm: "watch",
      medium: "series",
      mediumLabel: "Series",
      title: "Severance",
      shortTitle: "Severance",
      year: 2022,
      status: "in_progress",
      progress: 6,
      total: 10,
      rating: 9,
      favorite: false,
      artKey: "severance",
      palette: ["#1b3538", "#0c181a", "#a7cfc7", "sv"],
      recentOrder: 2
    },
    {
      id: "mood",
      realm: "watch",
      medium: "movie",
      mediumLabel: "Film",
      title: "In the Mood for Love",
      shortTitle: "Mood for Love",
      year: 2000,
      runtime: "1h 38m",
      status: "in_progress",
      progress: 0,
      total: 1,
      rating: 10,
      favorite: true,
      artKey: "mood",
      palette: ["#5a1d1b", "#1d0c0d", "#eab768", "md"],
      recentOrder: 3
    },
    {
      id: "spirited",
      realm: "watch",
      medium: "anime",
      mediumLabel: "Anime",
      title: "Spirited Away",
      shortTitle: "Spirited Away",
      year: 2001,
      runtime: "2h 5m",
      status: "completed",
      progress: 1,
      total: 1,
      rating: 10,
      favorite: true,
      palette: ["#1e2b44", "#12131c", "#cf6f54", "sp"],
      recentOrder: 4
    },
    {
      id: "perfect-days",
      realm: "watch",
      medium: "movie",
      mediumLabel: "Film",
      title: "Perfect Days",
      shortTitle: "Perfect Days",
      year: 2023,
      runtime: "2h 4m",
      status: "completed",
      progress: 1,
      total: 1,
      rating: 10,
      favorite: true,
      palette: ["#2d3b29", "#121711", "#d9c27e", "pd"],
      recentOrder: 5
    },
    {
      id: "shogun",
      realm: "watch",
      medium: "series",
      mediumLabel: "Series",
      title: "Sh\u014dgun",
      shortTitle: "Sh\u014dgun",
      year: 2024,
      status: "completed",
      progress: 10,
      total: 10,
      rating: 9,
      favorite: false,
      palette: ["#263138", "#101518", "#c99552", "sh"],
      recentOrder: 6
    },
    {
      id: "paris-texas",
      realm: "watch",
      medium: "movie",
      mediumLabel: "Film",
      title: "Paris, Texas",
      shortTitle: "Paris, Texas",
      year: 1984,
      runtime: "2h 25m",
      status: "completed",
      progress: 1,
      total: 1,
      rating: 10,
      favorite: false,
      palette: ["#4b2a22", "#171c1b", "#5da389", "pt"],
      recentOrder: 7
    },
    {
      id: "past-lives",
      realm: "watch",
      medium: "movie",
      mediumLabel: "Film",
      title: "Past Lives",
      shortTitle: "Past Lives",
      year: 2023,
      runtime: "1h 46m",
      status: "completed",
      progress: 1,
      total: 1,
      rating: 9,
      favorite: false,
      palette: ["#223047", "#111622", "#d8a87e", "pl"],
      recentOrder: 8
    },
    {
      id: "monster",
      realm: "watch",
      medium: "anime",
      mediumLabel: "Anime",
      title: "Monster",
      shortTitle: "Monster",
      year: 2004,
      status: "planned",
      progress: 0,
      total: 74,
      rating: null,
      favorite: false,
      palette: ["#1e2430", "#0e1014", "#8e9eb0", "mn"],
      recentOrder: 9
    },
    {
      id: "andor",
      realm: "watch",
      medium: "series",
      mediumLabel: "Series",
      title: "Andor",
      shortTitle: "Andor",
      year: 2022,
      status: "planned",
      progress: 0,
      total: 24,
      rating: null,
      favorite: false,
      palette: ["#332721", "#13100f", "#c98456", "an"],
      recentOrder: 10
    },
    {
      id: "stalker",
      realm: "watch",
      medium: "movie",
      mediumLabel: "Film",
      title: "Stalker",
      shortTitle: "Stalker",
      year: 1979,
      runtime: "2h 42m",
      status: "planned",
      progress: 0,
      total: 1,
      rating: null,
      favorite: false,
      palette: ["#2c2b22", "#12120e", "#9fa07a", "st"],
      recentOrder: 11
    },

    // Read (Books) realm
    {
      id: "dune",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "Dune",
      shortTitle: "Dune",
      author: "Frank Herbert",
      year: 1965,
      status: "in_progress",
      progress: 142,
      total: 412,
      rating: 9,
      favorite: true,
      palette: ["#6d4526", "#1d140e", "#e0b376", "du"],
      recentOrder: 1
    },
    {
      id: "disquiet",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "The Book of Disquiet",
      shortTitle: "Disquiet",
      author: "Fernando Pessoa",
      year: 1982,
      status: "in_progress",
      progress: 96,
      total: 380,
      rating: 10,
      favorite: true,
      palette: ["#293440", "#11151b", "#d6cfbe", "dq"],
      recentOrder: 2
    },
    {
      id: "piranesi",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "Piranesi",
      shortTitle: "Piranesi",
      author: "Susanna Clarke",
      year: 2020,
      status: "in_progress",
      progress: 178,
      total: 245,
      rating: 9,
      favorite: false,
      palette: ["#2a3c3c", "#111819", "#c8d5cf", "pr"],
      recentOrder: 3
    },
    {
      id: "left-hand",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "The Left Hand of Darkness",
      shortTitle: "Left Hand",
      author: "Ursula K. Le Guin",
      year: 1969,
      status: "completed",
      progress: 304,
      total: 304,
      rating: 10,
      favorite: true,
      palette: ["#24344c", "#0f1520", "#b8cde0", "lh"],
      recentOrder: 4
    },
    {
      id: "invisible-cities",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "Invisible Cities",
      shortTitle: "Invisible Cities",
      author: "Italo Calvino",
      year: 1972,
      status: "completed",
      progress: 165,
      total: 165,
      rating: 9,
      favorite: true,
      palette: ["#57332a", "#19110f", "#d7a98d", "ic"],
      recentOrder: 5
    },
    {
      id: "stoner",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "Stoner",
      shortTitle: "Stoner",
      author: "John Williams",
      year: 1965,
      status: "completed",
      progress: 278,
      total: 278,
      rating: 10,
      favorite: false,
      palette: ["#3a2f27", "#14110f", "#cbbca8", "sn"],
      recentOrder: 6
    },
    {
      id: "pachinko",
      realm: "read",
      medium: "book",
      mediumLabel: "Book",
      title: "Pachinko",
      shortTitle: "Pachinko",
      author: "Min Jin Lee",
      year: 2017,
      status: "planned",
      progress: 0,
      total: 490,
      rating: null,
      favorite: false,
      palette: ["#3f2436", "#150e13", "#d4b58b", "pk"],
      recentOrder: 7
    }
  ];

  var DIARY_LOGS = {
    watch: {
      27: [
        {
          itemId: "perfect-days",
          dateLabel: "12-27-2026",
          rating: 10,
          note: "Great soundtrack and pacing. Made me want to buy a film camera."
        }
      ],
      22: [
        {
          itemId: "frieren",
          dateLabel: "12-22-2026",
          rating: 9,
          note: "Watched Ep 12\u201314. Best fantasy anime I have seen in years."
        }
      ],
      14: [
        {
          itemId: "paris-texas",
          dateLabel: "12-14-2026",
          rating: 10,
          note: "Rewatch. Still looks incredible."
        }
      ],
      6: [
        {
          itemId: "shogun",
          dateLabel: "12-06-2026",
          rating: 9,
          note: "Finished the season finale."
        }
      ]
    },
    read: {
      27: [
        {
          itemId: "disquiet",
          dateLabel: "12-27-2026",
          rating: 10,
          note: "Read p. 80\u201396. Easy to pick up for ten minutes at a time."
        }
      ],
      18: [
        {
          itemId: "invisible-cities",
          dateLabel: "12-18-2026",
          rating: 9,
          note: "Finished Calvino."
        }
      ],
      9: [
        {
          itemId: "stoner",
          dateLabel: "12-09-2026",
          rating: 10,
          note: "Could not put it down in the last third."
        }
      ]
    }
  };

  var SPOTLIGHT_PICKS = [
    {
      id: "pick-perfect-days",
      itemId: "perfect-days",
      friend: "Sofia",
      hasNote: true,
      note: "Watch this on a Sunday afternoon. Really stuck with me."
    },
    {
      id: "pick-invisible-cities",
      itemId: "invisible-cities",
      friend: "Tiago",
      hasNote: true,
      note: "Short chapters, great to read a few pages before sleep."
    },
    {
      id: "pick-monster",
      itemId: "monster",
      friend: "In\u00eas",
      hasNote: true,
      note: "Slow start, impossible to stop after episode ten."
    },
    {
      id: "pick-past-lives",
      itemId: "past-lives",
      friend: "Duarte",
      hasNote: false,
      note: "That last scene is brutal."
    }
  ];

  var FRIEND_LOGS = [
    {
      day: "Today",
      entries: [
        {
          id: "log-1",
          itemId: "frieren",
          friend: "Sofia",
          action: "watched Ep 15\u201318 of",
          spoiler: true,
          spoilerReason: "Hidden (ahead of Ep 14)",
          reflection: "\u201cThe mage exam arc really picks up without losing what made the start great.\u201d"
        },
        {
          id: "log-2",
          itemId: "invisible-cities",
          friend: "Tiago",
          action: "finished",
          rating: 9,
          spoiler: false,
          reflection: "\u201cShort and weird in the best way.\u201d"
        }
      ]
    },
    {
      day: "Yesterday",
      entries: [
        {
          id: "log-3",
          itemId: "paris-texas",
          friend: "In\u00eas",
          action: "logged",
          rating: 10,
          spoiler: false,
          reflection: "\u201cRy Cooder\u2019s guitar over the desert opening hooked me immediately.\u201d"
        }
      ]
    }
  ];

  var state = {
    tab: "canto",
    realm: "watch",
    watchFilter: "all",
    sortMode: "az",
    libraryMode: "grid",
    librarySection: "in_progress",
    selectedDiaryDay: 27,
    friendsSubTab: "friends",
    revealedSpoilers: {},
    plannedSocial: {},
    toastTimer: null,
    lastUndo: null,
    activeSheet: null // { type: 'log', itemId, draftStatus, draftProgress, draftRating } | { type: 'spotlight', pickId }
  };

  function getItem(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  }

  function formatRating(ratingHalfStars) {
    if (!ratingHalfStars) return "";
    return (ratingHalfStars / 2).toFixed(1);
  }

  function getStatusLabels(realm) {
    if (realm === "read") {
      return [
        { key: "in_progress", label: "Reading" },
        { key: "planned", label: "To Read" },
        { key: "completed", label: "Read" },
        { key: "paused", label: "Paused" },
        { key: "dropped", label: "Dropped" }
      ];
    }
    return [
      { key: "in_progress", label: "Watching" },
      { key: "planned", label: "Planned" },
      { key: "completed", label: "Completed" },
      { key: "paused", label: "Paused" },
      { key: "dropped", label: "Dropped" }
    ];
  }

  function markInteracted() {}

  // =========================================================================
  // Toast Helper
  // =========================================================================
  function showToast(message, undoFn) {
    var toastEl = document.querySelector("[data-phone-toast]");
    var msgEl = document.querySelector("[data-toast-message]");
    var undoBtn = document.querySelector("[data-toast-undo]");
    if (!toastEl || !msgEl || !undoBtn) return;

    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }

    state.lastUndo = undoFn || null;
    msgEl.textContent = message;
    undoBtn.hidden = !undoFn;
    toastEl.classList.add("is-visible");

    state.toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
      state.lastUndo = null;
    }, 3800);
  }

  function hideToast() {
    var toastEl = document.querySelector("[data-phone-toast]");
    if (toastEl) toastEl.classList.remove("is-visible");
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }
    state.lastUndo = null;
  }

  // =========================================================================
  // Render Functions
  // =========================================================================
  function renderCantoScreen() {
    var feed = document.querySelector("[data-canto-feed]");
    var watchFilterBar = document.querySelector("[data-watch-filter-bar]");
    var readDivider = document.querySelector("[data-read-divider]");
    var sortBtn = document.querySelector("[data-toggle-sort]");
    if (!feed) return;

    if (watchFilterBar) watchFilterBar.hidden = state.realm !== "watch";
    if (readDivider) readDivider.hidden = state.realm === "watch";
    if (sortBtn) sortBtn.textContent = state.sortMode === "az" ? "A\u2013Z" : "Recent";

    var activeItems = ITEMS.filter(function (item) {
      if (item.realm !== state.realm || item.status !== "in_progress") return false;
      if (state.realm === "watch" && state.watchFilter !== "all" && item.medium !== state.watchFilter) {
        return false;
      }
      return true;
    });

    activeItems.sort(function (a, b) {
      if (state.sortMode === "az") return a.title.localeCompare(b.title);
      return a.recentOrder - b.recentOrder;
    });

    if (!activeItems.length) {
      feed.innerHTML =
        '<div style="padding: 28px 4px; color: var(--text-secondary); font-size: 13px;">' +
        '<p style="margin: 0 0 6px; font-family: var(--font-serif); font-size: 17px; color: var(--text-primary);">Nothing active here yet.</p>' +
        '<p style="margin: 0 0 12px;">Switch tabs or tap any title in Library to bring it back to Your Canto.</p>' +
        '<button type="button" class="app-text-action" style="color: var(--text-primary); border-bottom: 1px solid var(--border-focus);" data-reset-demo>Reset preview</button>' +
        "</div>";
      return;
    }

    if (state.realm === "watch") {
      feed.innerHTML = activeItems
        .map(function (item) {
          var isEpisodic = item.medium === "anime" || item.medium === "series";
          var metaText = isEpisodic
            ? item.mediumLabel + " \u00b7 " + item.progress + " of " + item.total + " episodes"
            : item.mediumLabel + " \u00b7 " + item.year + (item.runtime ? " \u00b7 " + item.runtime : "");
          var actionLabel = isEpisodic ? "+ 1 Ep" : "Complete";
          var artMarkup = item.artKey
            ? buildBannerSvg(item.artKey)
            : '<div class="media-banner-art" style="background: linear-gradient(135deg,' +
              item.palette[0] +
              "," +
              item.palette[1] +
              ');"></div>';

          return (
            '<article class="media-banner" data-open-log="' +
            item.id +
            '">' +
            artMarkup +
            '<div class="media-banner-scrim"></div>' +
            '<div class="media-banner-content">' +
            '<div class="media-banner-copy">' +
            '<h3 class="media-banner-title">' +
            escapeHtml(item.title) +
            "</h3>" +
            '<p class="media-banner-meta tabular">' +
            escapeHtml(metaText) +
            "</p>" +
            "</div>" +
            '<button type="button" class="banner-quick-btn" data-quick-bump="' +
            item.id +
            '">' +
            actionLabel +
            "</button>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    } else {
      feed.innerHTML = activeItems
        .map(function (item) {
          var pct = Math.round((item.progress / Math.max(1, item.total)) * 100);
          return (
            '<article class="book-banner" data-open-log="' +
            item.id +
            '">' +
            '<div class="book-banner-backdrop" style="background: linear-gradient(135deg, ' +
            item.palette[0] +
            ", " +
            item.palette[2] +
            ');"></div>' +
            '<div class="book-banner-scrim"></div>' +
            '<div class="book-cover-thumb">' +
            buildPosterSvg(item.palette, item.shortTitle, item.author) +
            "</div>" +
            '<div class="book-banner-body">' +
            "<div>" +
            '<h3 class="media-banner-title">' +
            escapeHtml(item.title) +
            "</h3>" +
            '<p class="book-banner-author">' +
            escapeHtml(item.author) +
            "</p>" +
            "</div>" +
            '<div class="book-banner-foot">' +
            '<span class="media-banner-meta tabular">p. ' +
            item.progress +
            " of " +
            item.total +
            " \u00b7 " +
            pct +
            "%</span>" +
            '<button type="button" class="banner-quick-btn" data-open-log-btn="' +
            item.id +
            '">Update</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderLibraryScreen() {
    var heading = document.querySelector("[data-library-heading]");
    var tabsEl = document.querySelector("[data-library-tabs]");
    var diaryDivider = document.querySelector("[data-diary-divider]");
    var bodyEl = document.querySelector("[data-library-body]");
    var toggleBtn = document.querySelector("[data-toggle-diary]");
    var toggleIconSlot = document.querySelector("[data-diary-toggle-icon]");
    if (!bodyEl || !tabsEl) return;

    var isDiary = state.libraryMode === "diary";
    if (heading) heading.textContent = isDiary ? "Diary" : "Library";
    tabsEl.hidden = isDiary;
    if (diaryDivider) diaryDivider.hidden = !isDiary;
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isDiary));
      toggleBtn.classList.toggle("is-active", isDiary);
    }
    if (toggleIconSlot) {
      toggleIconSlot.innerHTML = isDiary ? ICON_GRID : ICON_CALENDAR;
    }

    if (isDiary) {
      renderDiaryView(bodyEl);
      return;
    }

    var statuses = getStatusLabels(state.realm).slice(0, 3);
    var realmItems = ITEMS.filter(function (i) {
      return i.realm === state.realm;
    });

    tabsEl.innerHTML = statuses
      .map(function (st) {
        var active = state.librarySection === st.key;
        return (
          '<button type="button" class="app-tab-btn' +
          (active ? " is-active" : "") +
          '" data-lib-section="' +
          st.key +
          '" role="tab" aria-selected="' +
          active +
          '">' +
          st.label +
          "</button>"
        );
      })
      .join("");

    // Order sections starting with selected jump tab for snappy visual feedback
    var orderedStatuses = statuses.slice().sort(function (a, b) {
      if (a.key === state.librarySection) return -1;
      if (b.key === state.librarySection) return 1;
      return 0;
    });

    bodyEl.innerHTML = orderedStatuses
      .map(function (st) {
        var group = realmItems.filter(function (i) {
          return i.status === st.key;
        });
        if (!group.length) return "";
        return (
          '<section class="lib-section">' +
          '<div class="lib-section-head">' +
          '<h3 class="lib-section-title">' +
          st.label +
          "</h3>" +
          '<span class="lib-section-count tabular">' +
          group.length +
          "</span>" +
          "</div>" +
          '<div class="poster-grid">' +
          group
            .map(function (item) {
              var ratingMarkup = item.rating
                ? '<span class="poster-tile-rating tabular">' + formatRating(item.rating) + " \u2605</span>"
                : "";
              return (
                '<button type="button" class="poster-tile" data-open-log="' +
                item.id +
                '" title="' +
                escapeHtml(item.title) +
                '">' +
                buildPosterSvg(item.palette, item.shortTitle, String(item.year)) +
                ratingMarkup +
                "</button>"
              );
            })
            .join("") +
          "</div>" +
          "</section>"
        );
      })
      .join("");
  }

  function renderDiaryView(container) {
    var logsMap = DIARY_LOGS[state.realm] || {};
    var availableDays = Object.keys(logsMap).map(Number);
    if (!logsMap[state.selectedDiaryDay] && availableDays.length) {
      state.selectedDiaryDay = availableDays[availableDays.length - 1];
    }

    // December 2026 starts on Tuesday (offset 2: Sun, Mon empty)
    var daysHtml = '<span class="diary-day is-empty"></span><span class="diary-day is-empty"></span>';
    for (var d = 1; d <= 31; d++) {
      var has = Boolean(logsMap[d]);
      var sel = state.selectedDiaryDay === d;
      daysHtml +=
        '<button type="button" class="diary-day tabular' +
        (has ? " has-entry" : "") +
        (sel ? " is-selected" : "") +
        '" data-diary-day="' +
        d +
        '">' +
        d +
        "</button>";
    }

    var dayEntries = logsMap[state.selectedDiaryDay] || [];
    var entriesHtml = dayEntries.length
      ? dayEntries
          .map(function (entry) {
            var item = getItem(entry.itemId);
            if (!item) return "";
            return (
              '<article class="diary-row" data-open-log="' +
              item.id +
              '">' +
              '<div class="diary-row-poster">' +
              buildPosterSvg(item.palette, item.shortTitle, String(item.year)) +
              "</div>" +
              '<div class="diary-row-body">' +
              '<h4 class="diary-row-title">' +
              escapeHtml(item.title) +
              "</h4>" +
              '<p class="diary-row-meta tabular">' +
              formatRating(entry.rating) +
              " \u2605 \u00b7 " +
              entry.dateLabel +
              "</p>" +
              '<p class="diary-row-note">' +
              escapeHtml(entry.note) +
              "</p>" +
              "</div>" +
              "</article>"
            );
          })
          .join("")
      : '<p style="font-size: 12px; color: var(--text-muted); margin: 4px 0;">No entries logged on this day. Tap a dotted date above.</p>';

    container.innerHTML =
      '<div class="diary-month-bar">' +
      '<span class="diary-month-title">December 2026</span>' +
      '<span class="lib-section-count tabular">' +
      availableDays.length +
      " days logged</span>" +
      "</div>" +
      '<div class="diary-weekdays"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>' +
      '<div class="diary-days">' +
      daysHtml +
      "</div>" +
      '<div class="diary-entries">' +
      '<div class="diary-day-label tabular">12-' +
      String(state.selectedDiaryDay).padStart(2, "0") +
      "-2026</div>" +
      entriesHtml +
      "</div>";
  }

  function renderFriendsScreen() {
    var bodyEl = document.querySelector("[data-friends-body]");
    if (!bodyEl) return;

    document.querySelectorAll("[data-friends-sub]").forEach(function (btn) {
      var active = btn.getAttribute("data-friends-sub") === state.friendsSubTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (state.friendsSubTab === "friends") {
      var shelfHtml = SPOTLIGHT_PICKS.map(function (pick) {
        var item = getItem(pick.itemId);
        if (!item) return "";
        return (
          '<button type="button" class="spotlight-tile" data-open-spotlight="' +
          pick.id +
          '">' +
          '<div class="spotlight-poster">' +
          buildPosterSvg(item.palette, item.shortTitle, String(item.year)) +
          "</div>" +
          '<p class="spotlight-name">' +
          escapeHtml(item.title) +
          "</p>" +
          '<p class="spotlight-by">' +
          escapeHtml(pick.friend) +
          (pick.hasNote ? " \u00b7 Note" : "") +
          "</p>" +
          "</button>"
        );
      }).join("");

      bodyEl.innerHTML =
        '<div class="shelf-head">' +
        '<h3 class="shelf-title">From Your Friends</h3>' +
        '<span class="lib-section-count">Tap a pick</span>' +
        "</div>" +
        '<div class="spotlight-shelf">' +
        shelfHtml +
        "</div>" +
        '<div class="circle-block">' +
        '<div class="shelf-head">' +
        '<h3 class="shelf-title">Your Circle</h3>' +
        '<span class="lib-section-count tabular">3</span>' +
        "</div>" +
        '<div class="circle-row">' +
        '<div class="circle-avatar">S</div>' +
        '<div class="circle-copy">' +
        '<div class="circle-name">Sofia</div>' +
        '<div class="circle-activity">Watching Frieren and 2 more</div>' +
        "</div>" +
        "</div>" +
        '<div class="circle-row">' +
        '<div class="circle-avatar">T</div>' +
        '<div class="circle-copy">' +
        '<div class="circle-name">Tiago</div>' +
        '<div class="circle-activity">Reading Dune \u00b7 Watching Severance</div>' +
        "</div>" +
        "</div>" +
        '<div class="circle-row">' +
        '<div class="circle-avatar">I</div>' +
        '<div class="circle-copy">' +
        '<div class="circle-name">In\u00eas</div>' +
        '<div class="circle-activity">Watching Sh\u014dgun</div>' +
        "</div>" +
        "</div>" +
        "</div>";
    } else {
      bodyEl.innerHTML = FRIEND_LOGS.map(function (group) {
        return (
          '<div class="log-day-group">' +
          '<h3 class="log-day-title">' +
          escapeHtml(group.day) +
          "</h3>" +
          group.entries
            .map(function (entry) {
              var item = getItem(entry.itemId);
              if (!item) return "";
              var revealed = Boolean(state.revealedSpoilers[entry.id]);
              var planned = Boolean(state.plannedSocial[item.id]);
              var ratingPart = entry.rating
                ? ' <span class="tabular" style="color: var(--accent-warm);">\u00b7 ' +
                  formatRating(entry.rating) +
                  " \u2605</span>"
                : "";

              var reflectionHtml = entry.spoiler
                ? '<button type="button" class="spoiler-shield' +
                  (revealed ? " is-revealed" : "") +
                  '" data-reveal-spoiler="' +
                  entry.id +
                  '">' +
                  (revealed
                    ? escapeHtml(entry.reflection)
                    : escapeHtml(entry.spoilerReason) + " \u00b7 Tap to reveal") +
                  "</button>"
                : '<p class="diary-row-note">' + escapeHtml(entry.reflection) + "</p>";

              return (
                '<article class="log-row">' +
                '<div class="diary-row-poster">' +
                buildPosterSvg(item.palette, item.shortTitle, String(item.year)) +
                "</div>" +
                '<div class="log-row-body">' +
                '<p class="log-row-headline"><strong>' +
                escapeHtml(entry.friend) +
                "</strong> " +
                escapeHtml(entry.action) +
                " <em>" +
                escapeHtml(item.title) +
                "</em>" +
                ratingPart +
                "</p>" +
                reflectionHtml +
                '<button type="button" class="log-inline-action' +
                (planned ? " is-planned" : "") +
                '" data-social-plan="' +
                item.id +
                '">' +
                (planned ? "\u2713 In your list" : item.realm === "read" ? "+ To Read" : "+ Plan") +
                "</button>" +
                "</div>" +
                "</article>"
              );
            })
            .join("") +
          "</div>"
        );
      }).join("");
    }
  }

  function renderProfileScreen() {
    var bodyEl = document.querySelector("[data-profile-body]");
    if (!bodyEl) return;

    var counts = { movie: 41, series: 19, anime: 34, book: 26 };
    ITEMS.forEach(function (i) {
      if (i.status === "completed") counts[i.medium] = (counts[i.medium] || 0) + 1;
    });

    var watchFavs = ITEMS.filter(function (i) {
      return i.realm === "watch" && i.favorite;
    }).slice(0, 4);

    var bookFavs = ITEMS.filter(function (i) {
      return i.realm === "read" && i.favorite;
    }).slice(0, 4);

    function renderFavStrip(title, items) {
      return (
        '<div style="margin-bottom: 16px;">' +
        '<div class="lib-section-head">' +
        '<h3 class="lib-section-title">' +
        title +
        "</h3>" +
        '<span class="lib-section-count">Top 4</span>' +
        "</div>" +
        '<div class="poster-grid">' +
        items
          .map(function (item) {
            return (
              '<button type="button" class="poster-tile" data-open-log="' +
              item.id +
              '">' +
              buildPosterSvg(item.palette, item.shortTitle, String(item.year)) +
              "</button>"
            );
          })
          .join("") +
        "</div>" +
        "</div>"
      );
    }

    bodyEl.innerHTML =
      '<div class="profile-head">' +
      '<div class="profile-avatar">P</div>' +
      "<div>" +
      '<h3 class="profile-name">Pedro</h3>' +
      '<div class="profile-handle">@prcsousa \u00b7 Porto</div>' +
      "</div>" +
      "</div>" +
      '<div class="profile-stats tabular">' +
      '<div class="profile-stat"><span class="profile-stat-num">' + counts.movie + '</span><span class="profile-stat-lbl">Films</span></div>' +
      '<div class="profile-stat"><span class="profile-stat-num">' + counts.series + '</span><span class="profile-stat-lbl">Series</span></div>' +
      '<div class="profile-stat"><span class="profile-stat-num">' + counts.anime + '</span><span class="profile-stat-lbl">Anime</span></div>' +
      '<div class="profile-stat"><span class="profile-stat-num">' + counts.book + '</span><span class="profile-stat-lbl">Books</span></div>' +
      "</div>" +
      renderFavStrip("Watch Favorites", watchFavs) +
      renderFavStrip("Book Favorites", bookFavs);
  }

  // =========================================================================
  // 2-Tap MicroLogSheet & SpotlightDetailSheet
  // =========================================================================
  function renderStarSvg(starIndex, ratingHalfStars) {
    var val = ratingHalfStars || 0;
    var fullThreshold = starIndex * 2;
    var halfThreshold = starIndex * 2 - 1;
    var fillState = val >= fullThreshold ? "full" : val >= halfThreshold ? "half" : "empty";
    var starPath =
      "M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z";
    var clipId = nextSvgId("half-star-" + starIndex);

    if (fillState === "full") {
      return (
        '<svg class="star-svg" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="' + starPath + '" fill="#D6D3CD" stroke="#D6D3CD" stroke-width="1.2"/>' +
        "</svg>"
      );
    }
    if (fillState === "half") {
      return (
        '<svg class="star-svg" viewBox="0 0 24 24" aria-hidden="true">' +
        '<defs><clipPath id="' + clipId + '"><rect x="0" y="0" width="12" height="24"/></clipPath></defs>' +
        '<path d="' + starPath + '" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>' +
        '<path d="' + starPath + '" fill="#D6D3CD" clip-path="url(#' + clipId + ')"/>' +
        "</svg>"
      );
    }
    return (
      '<svg class="star-svg" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="' + starPath + '" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>' +
      "</svg>"
    );
  }

  function renderSheet() {
    var backdrop = document.querySelector("[data-sheet-backdrop]");
    var content = document.querySelector("[data-sheet-content]");
    if (!backdrop || !content) return;

    if (!state.activeSheet) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      return;
    }

    if (state.activeSheet.type === "spotlight") {
      var pick = null;
      for (var p = 0; p < SPOTLIGHT_PICKS.length; p++) {
        if (SPOTLIGHT_PICKS[p].id === state.activeSheet.pickId) {
          pick = SPOTLIGHT_PICKS[p];
          break;
        }
      }
      var pickedItem = pick ? getItem(pick.itemId) : null;
      if (!pick || !pickedItem) return;
      var isPlanned = Boolean(state.plannedSocial[pickedItem.id]);

      content.innerHTML =
        '<div class="phone-sheet-handle"></div>' +
        '<div class="sheet-head">' +
        "<div>" +
        '<h3 class="sheet-title">' + escapeHtml(pickedItem.title) + "</h3>" +
        '<p class="sheet-meta">Pinned by ' + escapeHtml(pick.friend) + " \u00b7 " + escapeHtml(pickedItem.mediumLabel) + "</p>" +
        "</div>" +
        '<button type="button" class="sheet-close" data-close-sheet aria-label="Close">&times;</button>' +
        "</div>" +
        '<p class="spotlight-sheet-quote">\u201c' + escapeHtml(pick.note) + "\u201d</p>" +
        '<button type="button" class="sheet-cta" data-spotlight-plan="' + pickedItem.id + '">' +
        (isPlanned ? "\u2713 Saved to your library" : pickedItem.realm === "read" ? "Add to To Read" : "Add to Planned") +
        "</button>";

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      return;
    }

    var item = getItem(state.activeSheet.itemId);
    if (!item) return;

    var statuses = getStatusLabels(item.realm);
    var showProgress =
      (item.medium === "anime" || item.medium === "series" || item.medium === "book") &&
      (state.activeSheet.draftStatus === "in_progress" ||
        state.activeSheet.draftStatus === "paused" ||
        state.activeSheet.draftStatus === "dropped");

    var stepperHtml = "";
    if (showProgress) {
      var unit = item.medium === "book" ? "Page" : "Episode";
      var valLabel =
        item.medium === "book"
          ? "p. " + state.activeSheet.draftProgress + " / " + item.total
          : state.activeSheet.draftProgress + " / " + item.total;
      stepperHtml =
        '<div class="sheet-stepper-row">' +
        '<span class="sheet-stepper-label">' + unit + " progress</span>" +
        '<div class="sheet-stepper-controls">' +
        '<button type="button" class="stepper-btn" data-step-delta="-1" aria-label="Decrease">&minus;</button>' +
        '<span class="stepper-val tabular">' + valLabel + "</span>" +
        '<button type="button" class="stepper-btn" data-step-delta="1" aria-label="Increase">+</button>' +
        "</div>" +
        "</div>";
    }

    var starsHtml = "";
    for (var s = 1; s <= 5; s++) {
      starsHtml +=
        '<div class="star-slot">' +
        renderStarSvg(s, state.activeSheet.draftRating) +
        '<button type="button" class="star-hit star-hit--left" data-set-rating="' +
        (s * 2 - 1) +
        '" aria-label="Rate ' +
        ((s * 2 - 1) / 2).toFixed(1) +
        ' stars"></button>' +
        '<button type="button" class="star-hit star-hit--right" data-set-rating="' +
        s * 2 +
        '" aria-label="Rate ' +
        s.toFixed(1) +
        ' stars"></button>' +
        "</div>";
    }

    var ratingReadout = state.activeSheet.draftRating
      ? formatRating(state.activeSheet.draftRating) + " / 5.0"
      : "Tap stars to rate";

    content.innerHTML =
      '<div class="phone-sheet-handle"></div>' +
      '<div class="sheet-head">' +
      "<div>" +
      '<h3 class="sheet-title">' + escapeHtml(item.title) + "</h3>" +
      '<p class="sheet-meta tabular">' +
      escapeHtml(item.mediumLabel) +
      " \u00b7 " +
      (item.author ? escapeHtml(item.author) : item.year) +
      "</p>" +
      "</div>" +
      '<button type="button" class="sheet-close" data-close-sheet aria-label="Close">&times;</button>' +
      "</div>" +
      '<div class="sheet-statuses">' +
      statuses
        .map(function (st) {
          var active = state.activeSheet.draftStatus === st.key;
          return (
            '<button type="button" class="sheet-status-btn' +
            (active ? " is-active" : "") +
            '" data-draft-status="' +
            st.key +
            '">' +
            st.label +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      stepperHtml +
      '<div class="sheet-rating-head">' +
      '<span class="sheet-rating-readout tabular">' + ratingReadout + "</span>" +
      (state.activeSheet.draftRating
        ? '<button type="button" class="sheet-rating-clear" data-clear-rating>Clear</button>'
        : "") +
      "</div>" +
      '<div class="star-bar" role="group" aria-label="Half-star rating">' +
      starsHtml +
      "</div>" +
      '<button type="button" class="sheet-cta" data-save-log>Save Log</button>';

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function syncChrome() {
    // Sync bottom tabs
    document.querySelectorAll("[data-phone-tab]").forEach(function (btn) {
      var active = btn.getAttribute("data-phone-tab") === state.tab;
      btn.classList.toggle("is-active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // Sync active screen visibility
    document.querySelectorAll("[data-phone-screen]").forEach(function (scr) {
      scr.hidden = scr.getAttribute("data-phone-screen") !== state.tab;
    });

    // Sync realm toggles & single dynamic Canto nav icon
    document.querySelectorAll("[data-set-realm]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-realm") === state.realm;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    var cantoNavIcon = document.querySelector("[data-canto-nav-icon]");
    if (cantoNavIcon) {
      cantoNavIcon.innerHTML = state.realm === "read" ? ICON_READ_BOOK : ICON_WATCH_TV;
    }

    // Sync Watch sub-filter underline tabs
    document.querySelectorAll("[data-watch-filter]").forEach(function (btn) {
      var active = btn.getAttribute("data-watch-filter") === state.watchFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderAll() {
    syncChrome();
    renderCantoScreen();
    renderLibraryScreen();
    renderFriendsScreen();
    renderProfileScreen();
    renderSheet();
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function initPhoneDemo() {
    var phone = document.querySelector(".phone-device");
    if (!phone) return;

    phone.addEventListener("click", function (event) {
      var target = event.target;

      // 1. Bottom navigation tab switch
      var navBtn = target.closest("[data-phone-tab]");
      if (navBtn) {
        markInteracted();
        state.tab = navBtn.getAttribute("data-phone-tab");
        state.activeSheet = null;
        renderAll();
        return;
      }

      // 2. Realm Watch / Read switch
      var realmBtn = target.closest("[data-set-realm]");
      if (realmBtn) {
        markInteracted();
        state.realm = realmBtn.getAttribute("data-set-realm");
        renderAll();
        return;
      }

      // 3. Watch filter tab
      var wfBtn = target.closest("[data-watch-filter]");
      if (wfBtn) {
        markInteracted();
        state.watchFilter = wfBtn.getAttribute("data-watch-filter");
        renderAll();
        return;
      }

      // 4. Sort toggle (A–Z / Recent)
      if (target.closest("[data-toggle-sort]")) {
        markInteracted();
        state.sortMode = state.sortMode === "az" ? "recent" : "az";
        renderCantoScreen();
        return;
      }

      // 4b. Reset preview demo
      if (target.closest("[data-reset-demo]")) {
        ITEMS.forEach(function (it) {
          if (it.id === "frieren") { it.status = "in_progress"; it.progress = 14; }
          if (it.id === "severance") { it.status = "in_progress"; it.progress = 6; }
          if (it.id === "mood") { it.status = "in_progress"; it.progress = 0; }
          if (it.id === "dune") { it.status = "in_progress"; it.progress = 142; }
          if (it.id === "disquiet") { it.status = "in_progress"; it.progress = 96; }
          if (it.id === "piranesi") { it.status = "in_progress"; it.progress = 178; }
        });
        state.watchFilter = "all";
        renderAll();
        return;
      }

      // 5. Quick + 1 Ep / Complete on MediaBanner
      var quickBtn = target.closest("[data-quick-bump]");
      if (quickBtn) {
        event.stopPropagation();
        markInteracted();
        var item = getItem(quickBtn.getAttribute("data-quick-bump"));
        if (!item) return;

        var prevProgress = item.progress;
        var prevStatus = item.status;

        if (item.medium === "movie") {
          item.status = "completed";
          item.progress = 1;
          renderAll();
          showToast(item.shortTitle + " \u00b7 Completed", function () {
            item.status = prevStatus;
            item.progress = prevProgress;
            renderAll();
          });
        } else if (item.progress < item.total) {
          item.progress += 1;
          var reachedEnd = item.progress >= item.total;
          if (reachedEnd) item.status = "completed";
          renderAll();
          showToast(
            item.shortTitle + " \u00b7 Ep " + item.progress + (reachedEnd ? " (Completed)" : ""),
            function () {
              item.progress = prevProgress;
              item.status = prevStatus;
              renderAll();
            }
          );
        }
        return;
      }

      // 6. Undo button in toast
      if (target.closest("[data-toast-undo]")) {
        if (typeof state.lastUndo === "function") {
          var fn = state.lastUndo;
          hideToast();
          fn();
        }
        return;
      }

      // 7. Toggle Diary / Library Grid
      if (target.closest("[data-toggle-diary]")) {
        markInteracted();
        state.libraryMode = state.libraryMode === "grid" ? "diary" : "grid";
        renderLibraryScreen();
        return;
      }

      // 8. Library section jump tab
      var libSecBtn = target.closest("[data-lib-section]");
      if (libSecBtn) {
        markInteracted();
        state.librarySection = libSecBtn.getAttribute("data-lib-section");
        renderLibraryScreen();
        return;
      }

      // 9. Diary day click
      var diaryDayBtn = target.closest("[data-diary-day]");
      if (diaryDayBtn) {
        markInteracted();
        state.selectedDiaryDay = Number(diaryDayBtn.getAttribute("data-diary-day"));
        renderLibraryScreen();
        return;
      }

      // 10. Friends sub-tab
      var frSub = target.closest("[data-friends-sub]");
      if (frSub) {
        markInteracted();
        state.friendsSubTab = frSub.getAttribute("data-friends-sub");
        renderFriendsScreen();
        return;
      }

      // 11. Spoiler shield reveal
      var spoilerBtn = target.closest("[data-reveal-spoiler]");
      if (spoilerBtn) {
        markInteracted();
        var logId = spoilerBtn.getAttribute("data-reveal-spoiler");
        state.revealedSpoilers[logId] = !state.revealedSpoilers[logId];
        renderFriendsScreen();
        return;
      }

      // 12. Inline + Plan from Logs
      var planBtn = target.closest("[data-social-plan]");
      if (planBtn) {
        markInteracted();
        var planId = planBtn.getAttribute("data-social-plan");
        state.plannedSocial[planId] = !state.plannedSocial[planId];
        renderFriendsScreen();
        var plannedItem = getItem(planId);
        if (plannedItem && state.plannedSocial[planId]) {
          showToast("Added " + plannedItem.shortTitle + " to Planned");
        }
        return;
      }

      // 13. Open Friend Spotlight detail sheet
      var spotBtn = target.closest("[data-open-spotlight]");
      if (spotBtn) {
        markInteracted();
        state.activeSheet = {
          type: "spotlight",
          pickId: spotBtn.getAttribute("data-open-spotlight")
        };
        renderSheet();
        return;
      }

      // 14. Spotlight sheet Add to Planned CTA
      var spotPlanBtn = target.closest("[data-spotlight-plan]");
      if (spotPlanBtn) {
        markInteracted();
        var sItemId = spotPlanBtn.getAttribute("data-spotlight-plan");
        state.plannedSocial[sItemId] = !state.plannedSocial[sItemId];
        state.activeSheet = null;
        renderAll();
        var sItem = getItem(sItemId);
        if (sItem && state.plannedSocial[sItemId]) {
          showToast(sItem.shortTitle + " \u00b7 Added offline");
        }
        return;
      }

      // 15. Sheet controls (close, status, stepper, rating, save)
      if (target.closest("[data-close-sheet]") || target.matches("[data-sheet-backdrop]")) {
        state.activeSheet = null;
        renderSheet();
        return;
      }

      var draftStatusBtn = target.closest("[data-draft-status]");
      if (draftStatusBtn && state.activeSheet && state.activeSheet.type === "log") {
        state.activeSheet.draftStatus = draftStatusBtn.getAttribute("data-draft-status");
        renderSheet();
        return;
      }

      var stepBtn = target.closest("[data-step-delta]");
      if (stepBtn && state.activeSheet && state.activeSheet.type === "log") {
        var logItem = getItem(state.activeSheet.itemId);
        if (!logItem) return;
        var dir = Number(stepBtn.getAttribute("data-step-delta"));
        var step = logItem.medium === "book" ? 15 : 1;
        state.activeSheet.draftProgress = Math.max(
          0,
          Math.min(logItem.total, state.activeSheet.draftProgress + dir * step)
        );
        renderSheet();
        return;
      }

      var ratingBtn = target.closest("[data-set-rating]");
      if (ratingBtn && state.activeSheet && state.activeSheet.type === "log") {
        var nextRating = Number(ratingBtn.getAttribute("data-set-rating"));
        state.activeSheet.draftRating =
          state.activeSheet.draftRating === nextRating ? null : nextRating;
        renderSheet();
        return;
      }

      if (target.closest("[data-clear-rating]") && state.activeSheet && state.activeSheet.type === "log") {
        state.activeSheet.draftRating = null;
        renderSheet();
        return;
      }

      if (target.closest("[data-save-log]") && state.activeSheet && state.activeSheet.type === "log") {
        var targetItem = getItem(state.activeSheet.itemId);
        if (targetItem) {
          targetItem.status = state.activeSheet.draftStatus;
          targetItem.progress =
            targetItem.status === "completed" ? targetItem.total : state.activeSheet.draftProgress;
          targetItem.rating = state.activeSheet.draftRating;
          var summary = targetItem.shortTitle;
          if (targetItem.rating) summary += " \u00b7 " + formatRating(targetItem.rating) + " \u2605";
          state.activeSheet = null;
          renderAll();
          showToast("Saved \u00b7 " + summary);
        }
        return;
      }

      // 16. Open MicroLogSheet on any banner / poster / Update button
      var openLogEl = target.closest("[data-open-log], [data-open-log-btn]");
      if (openLogEl) {
        markInteracted();
        var itemId =
          openLogEl.getAttribute("data-open-log-btn") ||
          openLogEl.getAttribute("data-open-log");
        var selected = getItem(itemId);
        if (!selected) return;
        state.activeSheet = {
          type: "log",
          itemId: selected.id,
          draftStatus: selected.status,
          draftProgress: selected.progress,
          draftRating: selected.rating
        };
        renderSheet();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.activeSheet) {
        state.activeSheet = null;
        renderSheet();
      }
    });

    renderAll();
  }

  // =========================================================================
  // Public Release Countdown (Jan 14, 2027 00:00 UTC / WET)
  // Automatically unlocks Google Play buttons once the target time is reached
  // =========================================================================
  function initReleaseCountdown() {
    var RELEASE_AT = Date.UTC(2027, 0, 14, 0, 0, 0);
    var box = document.querySelector("[data-release-countdown]");
    var inlineTimer = document.querySelector("[data-release-inline-countdown]");
    var daysEl = document.querySelector("[data-cd-days]");
    var hoursEl = document.querySelector("[data-cd-hours]");
    var minsEl = document.querySelector("[data-cd-mins]");
    var secsEl = document.querySelector("[data-cd-secs]");
    var playBtns = document.querySelectorAll("[data-play-btn]");
    var playLinks = document.querySelectorAll("[data-play-link]");
    var downloadTitle = document.querySelector("[data-download-title]");

    if (!box && !inlineTimer && !playBtns.length) return;

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function unlockButtons() {
      if (box) box.hidden = true;
      if (inlineTimer) inlineTimer.hidden = true;
      if (downloadTitle) downloadTitle.textContent = "Available on Android";

      playBtns.forEach(function (btn) {
        var url = btn.getAttribute("data-play-href");
        if (url) btn.setAttribute("href", url);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
        btn.setAttribute("aria-label", "Get Canto on Google Play");
        btn.removeAttribute("aria-disabled");
        btn.removeAttribute("tabindex");
        btn.classList.remove("is-locked");
        var kicker = btn.querySelector("[data-play-kicker]");
        if (kicker) kicker.textContent = "Get it on";
      });

      playLinks.forEach(function (link) {
        var url = link.getAttribute("data-play-href");
        if (url) link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.classList.remove("is-locked-link");
      });
    }

    // Prevent clicks while locked
    playBtns.forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        if (btn.classList.contains("is-locked")) {
          event.preventDefault();
        }
      });
    });

    var timerId = null;

    function tick() {
      var diff = RELEASE_AT - Date.now();
      if (diff <= 0) {
        if (timerId) {
          window.clearInterval(timerId);
          timerId = null;
        }
        unlockButtons();
        return;
      }

      var totalSeconds = Math.floor(diff / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var mins = Math.floor((totalSeconds % 3600) / 60);
      var secs = totalSeconds % 60;

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(mins);
      if (secsEl) secsEl.textContent = pad(secs);
      if (inlineTimer) {
        inlineTimer.textContent =
          pad(days) + "d " + pad(hours) + "h " + pad(mins) + "m " + pad(secs) + "s";
      }
    }

    tick();
    if (RELEASE_AT - Date.now() > 0) {
      timerId = window.setInterval(tick, 1000);
    }
  }

  function init() {
    initTopbarScroll();
    initReleaseCountdown();
    initPhoneDemo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
