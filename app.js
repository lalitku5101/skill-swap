// ============================================================
// SkillSwap — Peer Skill Exchange & Time-Credit Platform
// ============================================================
// TODO: Replace with your actual Roll Number before deploying:
const ROLL_NUMBER = "2601030130";

const STORAGE_KEY = "skillswap_state_v1";
const THEME_KEY = "skillswap_theme_v1";
const STARTING_CREDITS = 10;
const MAX_ACTIVE_BOOKINGS = 3;
const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

// -------------------- Seed Data --------------------
function hoursFromNow(hours) {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

function createInitialState() {
  const members = [
    { id: "m1", name: "Aarav Mehta" },
    { id: "m2", name: "Lalit kumar" },
    { id: "m3", name: "Rohan Verma" },
    { id: "m4", name: "Sneha Kulkarni" },
    { id: "m5", name: "Kabir Das" }
  ];

  const offers = [
    {
      id: "o1",
      title: "Python Debugging & Problem Solving",
      mentorId: "m1",
      category: "Programming",
      level: "Beginner",
      duration: 60,
      creditCost: 3,
      ratings: [5, 5, 4],
      slots: [
        { id: "s101", startTime: hoursFromNow(-1), bookedByBookingId: "BK-1001" },
        { id: "s102", startTime: hoursFromNow(1), bookedByBookingId: "BK-1002" },
        { id: "s103", startTime: hoursFromNow(6), bookedByBookingId: "BK-1003" },
        { id: "s104", startTime: hoursFromNow(26), bookedByBookingId: null }
      ]
    },
    {
      id: "o2",
      title: "Figma Auto-Layout & UI Systems",
      mentorId: "m2",
      category: "Design",
      level: "Intermediate",
      duration: 60,
      creditCost: 4,
      ratings: [5, 4],
      slots: [
        { id: "s201", startTime: hoursFromNow(5), bookedByBookingId: null },
        { id: "s202", startTime: hoursFromNow(28), bookedByBookingId: null },
        { id: "s203", startTime: hoursFromNow(50), bookedByBookingId: null }
      ]
    },
    {
      id: "o3",
      title: "Conversational Spanish Basics",
      mentorId: "m3",
      category: "Languages",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [5, 5, 5],
      slots: [
        { id: "s301", startTime: hoursFromNow(8), bookedByBookingId: null },
        { id: "s302", startTime: hoursFromNow(30), bookedByBookingId: null },
        { id: "s303", startTime: hoursFromNow(72), bookedByBookingId: null }
      ]
    },
    {
      id: "o4",
      title: "Acoustic Guitar Fingerpicking",
      mentorId: "m4",
      category: "Music",
      level: "Intermediate",
      duration: 30,
      creditCost: 2,
      ratings: [4, 5],
      slots: [
        { id: "s401", startTime: hoursFromNow(10), bookedByBookingId: null },
        { id: "s402", startTime: hoursFromNow(34), bookedByBookingId: null }
      ]
    },
    {
      id: "o5",
      title: "Linear Algebra Exam Prep",
      mentorId: "m5",
      category: "Academics",
      level: "Intermediate",
      duration: 60,
      creditCost: 3,
      ratings: [4, 4, 5],
      slots: [
        { id: "s501", startTime: hoursFromNow(14), bookedByBookingId: null },
        { id: "s502", startTime: hoursFromNow(38), bookedByBookingId: null }
      ]
    },
    {
      id: "o6",
      title: "React Hooks & State Patterns",
      mentorId: "m1",
      category: "Programming",
      level: "Advanced",
      duration: 60,
      creditCost: 5,
      ratings: [5, 4],
      slots: [
        { id: "s601", startTime: hoursFromNow(18), bookedByBookingId: null },
        { id: "s602", startTime: hoursFromNow(42), bookedByBookingId: null }
      ]
    },
    {
      id: "o7",
      title: "CSS Grid & Responsive Layouts",
      mentorId: "m2",
      category: "Design",
      level: "Beginner",
      duration: 30,
      creditCost: 1,
      ratings: [5],
      slots: [
        { id: "s701", startTime: hoursFromNow(12), bookedByBookingId: null },
        { id: "s702", startTime: hoursFromNow(36), bookedByBookingId: null }
      ]
    },
    {
      id: "o8",
      title: "Japanese Hiragana & Katakana",
      mentorId: "m3",
      category: "Languages",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [4, 5],
      slots: [
        { id: "s801", startTime: hoursFromNow(22), bookedByBookingId: null },
        { id: "s802", startTime: hoursFromNow(46), bookedByBookingId: null }
      ]
    },
    {
      id: "o9",
      title: "Music Theory & Chord Progressions",
      mentorId: "m4",
      category: "Music",
      level: "Beginner",
      duration: 30,
      creditCost: 1,
      ratings: [4],
      slots: [
        { id: "s901", startTime: hoursFromNow(24), bookedByBookingId: null },
        { id: "s902", startTime: hoursFromNow(48), bookedByBookingId: null }
      ]
    },
    {
      id: "o10",
      title: "Data Structures: Trees & Graphs",
      mentorId: "m5",
      category: "Programming",
      level: "Intermediate",
      duration: 60,
      creditCost: 4,
      ratings: [5, 5],
      slots: [
        { id: "s1001", startTime: hoursFromNow(5), bookedByBookingId: null },
        { id: "s1002", startTime: hoursFromNow(52), bookedByBookingId: null }
      ]
    },
    {
      id: "o11",
      title: "Technical Resume & Portfolio Review",
      mentorId: "m2",
      category: "Academics",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [5, 4],
      slots: [
        { id: "s1101", startTime: hoursFromNow(20), bookedByBookingId: null },
        { id: "s1102", startTime: hoursFromNow(60), bookedByBookingId: null }
      ]
    },
    {
      id: "o12",
      title: "SQL Joins & Query Optimization",
      mentorId: "m1",
      category: "Programming",
      level: "Intermediate",
      duration: 60,
      creditCost: 3,
      ratings: [4, 5],
      slots: [
        { id: "s1201", startTime: hoursFromNow(32), bookedByBookingId: null },
        { id: "s1202", startTime: hoursFromNow(70), bookedByBookingId: null }
      ]
    },
    {
      id: "o13",
      title: "Public Speaking & Pitch Practice",
      mentorId: "m3",
      category: "Academics",
      level: "Advanced",
      duration: 60,
      creditCost: 4,
      ratings: [5],
      slots: [
        { id: "s1301", startTime: hoursFromNow(40), bookedByBookingId: null }
      ]
    },
    {
      id: "o14",
      title: "Ableton Live Beat Making (Demo Full)",
      mentorId: "m4",
      category: "Music",
      level: "Advanced",
      duration: 60,
      creditCost: 5,
      ratings: [5, 5],
      slots: [
        { id: "s1401", startTime: hoursFromNow(16), bookedByBookingId: "BK-1004" }
      ]
    }
  ];

  // Pre-seeded bookings so evaluator can test <2h cancel, >=2h cancel, and post-start completion immediately
  const bookings = [
    {
      id: "BK-1001",
      offerId: "o1",
      slotId: "s101",
      learnerId: "m2",
      mentorId: "m1",
      skillTitle: "Python Debugging & Problem Solving",
      startTime: offers[0].slots[0].startTime,
      duration: 60,
      credits: 3,
      status: "Booked",
      rating: null,
      createdAt: hoursFromNow(-5)
    },
    {
      id: "BK-1002",
      offerId: "o1",
      slotId: "s102",
      learnerId: "m3",
      mentorId: "m1",
      skillTitle: "Python Debugging & Problem Solving",
      startTime: offers[0].slots[1].startTime,
      duration: 60,
      credits: 3,
      status: "Booked",
      rating: null,
      createdAt: hoursFromNow(-3)
    },
    {
      id: "BK-1003",
      offerId: "o1",
      slotId: "s103",
      learnerId: "m4",
      mentorId: "m1",
      skillTitle: "Python Debugging & Problem Solving",
      startTime: offers[0].slots[2].startTime,
      duration: 60,
      credits: 3,
      status: "Booked",
      rating: null,
      createdAt: hoursFromNow(-2)
    },
    {
      id: "BK-1004",
      offerId: "o14",
      slotId: "s1401",
      learnerId: "m5",
      mentorId: "m4",
      skillTitle: "Ableton Live Beat Making (Demo Full)",
      startTime: offers[13].slots[0].startTime,
      duration: 60,
      credits: 5,
      status: "Booked",
      rating: null,
      createdAt: hoursFromNow(-1)
    }
  ];

  const ledger = [
    {
      id: "TX-1",
      memberId: "m2",
      type: "booking",
      amount: -3,
      bookingId: "BK-1001",
      sessionTitle: "Python Debugging & Problem Solving",
      note: "Booked session with Aarav Mehta",
      date: hoursFromNow(-5)
    },
    {
      id: "TX-2",
      memberId: "m3",
      type: "booking",
      amount: -3,
      bookingId: "BK-1002",
      sessionTitle: "Python Debugging & Problem Solving",
      note: "Booked session with Aarav Mehta",
      date: hoursFromNow(-3)
    },
    {
      id: "TX-3",
      memberId: "m4",
      type: "booking",
      amount: -3,
      bookingId: "BK-1003",
      sessionTitle: "Python Debugging & Problem Solving",
      note: "Booked session with Aarav Mehta",
      date: hoursFromNow(-2)
    },
    {
      id: "TX-4",
      memberId: "m5",
      type: "booking",
      amount: -5,
      bookingId: "BK-1004",
      sessionTitle: "Ableton Live Beat Making (Demo Full)",
      note: "Booked session with Sneha Kulkarni",
      date: hoursFromNow(-1)
    }
  ];

  return {
    activeMemberId: "m2",
    nextBookingSeq: 1005,
    nextOfferSeq: 15,
    nextSlotSeq: 2000,
    nextTxSeq: 5,
    members,
    offers,
    bookings,
    ledger
  };
}

// -------------------- State & Persistence --------------------
let state = loadState();
let currentView = "marketplace";
let activeModalOfferId = null;
let pendingNewSlots = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createInitialState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.members) || !Array.isArray(parsed.offers)) {
      throw new Error("Invalid state");
    }
    return parsed;
  } catch {
    const seeded = createInitialState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// -------------------- Single Source of Truth Rules Engine --------------------
function getMember(memberId) {
  return state.members.find((m) => m.id === memberId) || state.members[0];
}

function getMemberBalance(memberId) {
  const sum = state.ledger
    .filter((entry) => entry.memberId === memberId)
    .reduce((acc, entry) => acc + entry.amount, 0);
  return STARTING_CREDITS + sum;
}

function getOfferAverageRating(offer) {
  if (!offer.ratings || offer.ratings.length === 0) return 0;
  const sum = offer.ratings.reduce((a, b) => a + b, 0);
  return Number((sum / offer.ratings.length).toFixed(1));
}

function getOpenSlots(offer, nowMs = Date.now()) {
  return offer.slots.filter(
    (slot) => !slot.bookedByBookingId && new Date(slot.startTime).getTime() > nowMs
  );
}

function getActiveLearnerBookings(memberId) {
  return state.bookings.filter(
    (b) => b.learnerId === memberId && b.status === "Booked"
  );
}

function hasTimeOverlap(startA, durationA, startB, durationB) {
  const aStart = new Date(startA).getTime();
  const aEnd = aStart + durationA * 60 * 1000;
  const bStart = new Date(startB).getTime();
  const bEnd = bStart + durationB * 60 * 1000;
  return aStart < bEnd && bStart < aEnd;
}

function bookSlot(offerId, slotId, learnerId) {
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return { ok: false, error: "Offer not found." };

  // Block 5: Self-booking
  if (offer.mentorId === learnerId) {
    return { ok: false, error: "You cannot book your own skill offer." };
  }

  const slot = offer.slots.find((s) => s.id === slotId);
  if (!slot) return { ok: false, error: "Selected time slot does not exist." };

  const nowMs = Date.now();
  const slotMs = new Date(slot.startTime).getTime();

  // Block 2: Slot already taken or in the past
  if (slot.bookedByBookingId) {
    return { ok: false, error: "This slot is already booked by another learner." };
  }
  if (slotMs <= nowMs) {
    return { ok: false, error: "Cannot book a slot that is in the past." };
  }

  // Block 1: Not enough credits
  const balance = getMemberBalance(learnerId);
  if (balance < offer.creditCost) {
    return {
      ok: false,
      error: `Not enough credits. You have ${balance} credit(s), but this session costs ${offer.creditCost}.`
    };
  }

  // Block 3: Max 3 active bookings
  const activeBookings = getActiveLearnerBookings(learnerId);
  if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
    return {
      ok: false,
      error: `Booking limit reached: you already have ${MAX_ACTIVE_BOOKINGS} active bookings.`
    };
  }

  // Block 4: Overlapping session time
  const overlapping = activeBookings.find((b) =>
    hasTimeOverlap(b.startTime, b.duration, slot.startTime, offer.duration)
  );
  if (overlapping) {
    return {
      ok: false,
      error: `Time overlap: this slot clashes with your active booking "${overlapping.skillTitle}" (${overlapping.id}).`
    };
  }

  // Atomic commit: booking + slot lock + immediate credit deduction
  const bookingId = `BK-${state.nextBookingSeq++}`;
  const mentor = getMember(offer.mentorId);
  const booking = {
    id: bookingId,
    offerId: offer.id,
    slotId: slot.id,
    learnerId,
    mentorId: offer.mentorId,
    skillTitle: offer.title,
    startTime: slot.startTime,
    duration: offer.duration,
    credits: offer.creditCost,
    status: "Booked",
    rating: null,
    createdAt: new Date().toISOString()
  };

  slot.bookedByBookingId = bookingId;
  state.bookings.push(booking);
  state.ledger.push({
    id: `TX-${state.nextTxSeq++}`,
    memberId: learnerId,
    type: "booking",
    amount: -offer.creditCost,
    bookingId,
    sessionTitle: offer.title,
    note: `Booked session with ${mentor.name}`,
    date: new Date().toISOString()
  });

  saveState();
  return { ok: true, booking };
}

function cancelBooking(bookingId, memberId) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.learnerId !== memberId) {
    return { ok: false, error: "Only the learner who booked this session can cancel it." };
  }
  if (booking.status !== "Booked") {
    return { ok: false, error: `Cannot cancel a session that is already ${booking.status}.` };
  }

  const nowMs = Date.now();
  const startMs = new Date(booking.startTime).getTime();
  const msUntilStart = startMs - nowMs;
  const isFullRefund = msUntilStart >= TWO_HOURS_MS;
  const refundAmount = isFullRefund
    ? booking.credits
    : Math.floor(booking.credits * 0.5);

  booking.status = "Cancelled";

  // Release the slot so it becomes available again
  const offer = state.offers.find((o) => o.id === booking.offerId);
  if (offer) {
    const slot = offer.slots.find((s) => s.id === booking.slotId);
    if (slot && slot.bookedByBookingId === booking.id) {
      slot.bookedByBookingId = null;
    }
  }

  state.ledger.push({
    id: `TX-${state.nextTxSeq++}`,
    memberId: booking.learnerId,
    type: "refund",
    amount: refundAmount,
    bookingId: booking.id,
    sessionTitle: booking.skillTitle,
    note: isFullRefund
      ? "Cancelled ≥ 2 hours before start (100% refund)"
      : "Cancelled < 2 hours before start (50% refund, rounded down)",
    date: new Date().toISOString()
  });

  saveState();
  return { ok: true, refundAmount, isFullRefund };
}

function completeBooking(bookingId, mentorId) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.mentorId !== mentorId) {
    return { ok: false, error: "Only the offer's mentor can complete this session." };
  }
  if (booking.status === "Cancelled") {
    return { ok: false, error: "Cannot mark a Cancelled session as Completed." };
  }
  if (booking.status === "Completed") {
    return { ok: false, error: "This session is already Completed." };
  }

  const nowMs = Date.now();
  const startMs = new Date(booking.startTime).getTime();
  if (nowMs < startMs) {
    return {
      ok: false,
      error: "Cannot mark Completed before the session start time."
    };
  }

  const learner = getMember(booking.learnerId);
  booking.status = "Completed";
  state.ledger.push({
    id: `TX-${state.nextTxSeq++}`,
    memberId: booking.mentorId,
    type: "earning",
    amount: booking.credits,
    bookingId: booking.id,
    sessionTitle: booking.skillTitle,
    note: `Completed session with ${learner.name}`,
    date: new Date().toISOString()
  });

  saveState();
  return { ok: true, earned: booking.credits };
}

function rateBooking(bookingId, learnerId, stars) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.learnerId !== learnerId) {
    return { ok: false, error: "Only the learner can rate this session." };
  }
  if (booking.status !== "Completed") {
    return { ok: false, error: "You can only rate a Completed session." };
  }
  if (booking.rating !== null) {
    return { ok: false, error: "You have already rated this session." };
  }
  const numericStars = Number(stars);
  if (!Number.isInteger(numericStars) || numericStars < 1 || numericStars > 5) {
    return { ok: false, error: "Rating must be a whole number from 1 to 5." };
  }

  booking.rating = numericStars;
  const offer = state.offers.find((o) => o.id === booking.offerId);
  if (offer) {
    offer.ratings.push(numericStars);
  }

  saveState();
  return { ok: true };
}

function createOffer({ title, category, level, duration, creditCost, slotIsoStrings, mentorId }) {
  const cleanTitle = (title || "").trim();
  if (!cleanTitle) {
    return { ok: false, error: "Skill title cannot be empty." };
  }
  if (!category) {
    return { ok: false, error: "Please select a category." };
  }
  if (!["Beginner", "Intermediate", "Advanced"].includes(level)) {
    return { ok: false, error: "Please select a valid level." };
  }
  const numericDuration = Number(duration);
  if (![30, 60].includes(numericDuration)) {
    return { ok: false, error: "Duration must be 30 or 60 minutes." };
  }
  const numericCost = Number(creditCost);
  if (!Number.isInteger(numericCost) || numericCost < 1 || numericCost > 5) {
    return { ok: false, error: "Credit cost must be a whole number between 1 and 5." };
  }
  if (!Array.isArray(slotIsoStrings) || slotIsoStrings.length === 0) {
    return { ok: false, error: "Please add at least one future time slot." };
  }

  const nowMs = Date.now();
  const validSlots = [];
  for (const iso of slotIsoStrings) {
    const ms = new Date(iso).getTime();
    if (Number.isNaN(ms) || ms <= nowMs) {
      return { ok: false, error: "All time slots must be valid future dates/times." };
    }
    validSlots.push({
      id: `s${state.nextSlotSeq++}`,
      startTime: new Date(ms).toISOString(),
      bookedByBookingId: null
    });
  }

  const newOffer = {
    id: `o${state.nextOfferSeq++}`,
    title: cleanTitle,
    mentorId,
    category,
    level,
    duration: numericDuration,
    creditCost: numericCost,
    ratings: [],
    slots: validSlots
  };

  state.offers.unshift(newOffer);
  saveState();
  return { ok: true, offer: newOffer };
}

// -------------------- Formatting & UI Helpers --------------------
function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

// -------------------- Rendering --------------------
function renderAll() {
  renderHeader();
  renderMarketplace();
  renderWallet();
  renderMySessions();
  renderMentorDesk();
  if (activeModalOfferId) {
    renderBookingModal(activeModalOfferId);
  }
}

function renderHeader() {
  document.getElementById("rollNumberText").textContent = ROLL_NUMBER;

  const select = document.getElementById("memberSelect");
  select.innerHTML = state.members
    .map((m) => `<option value="${m.id}">${escapeHtml(m.name)}</option>`)
    .join("");
  select.value = state.activeMemberId;

  const balance = getMemberBalance(state.activeMemberId);
  document.getElementById("headerBalance").textContent = balance;

  const myBookings = state.bookings.filter((b) => b.learnerId === state.activeMemberId);
  document.getElementById("mySessionsCount").textContent = myBookings.length;

  const mentorBooked = state.bookings.filter(
    (b) => b.mentorId === state.activeMemberId && b.status === "Booked"
  );
  document.getElementById("mentorBookingsCount").textContent = mentorBooked.length;
}

function renderMarketplace() {
  const categories = [...new Set(state.offers.map((o) => o.category))].sort();
  const categorySelect = document.getElementById("categoryFilter");
  const prevCat = categorySelect.value || "all";
  categorySelect.innerHTML =
    `<option value="all">All Categories</option>` +
    categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  categorySelect.value = categories.includes(prevCat) ? prevCat : "all";

  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const catFilter = categorySelect.value;
  const levelFilter = document.getElementById("levelFilter").value;
  const sortBy = document.getElementById("sortSelect").value;

  const filtered = state.offers
    .filter((offer) => {
      const mentor = getMember(offer.mentorId);
      const matchesQuery =
        !query ||
        offer.title.toLowerCase().includes(query) ||
        mentor.name.toLowerCase().includes(query);
      const matchesCat = catFilter === "all" || offer.category === catFilter;
      const matchesLevel = levelFilter === "all" || offer.level === levelFilter;
      return matchesQuery && matchesCat && matchesLevel;
    })
    .sort((a, b) => {
      if (sortBy === "cost-asc") return a.creditCost - b.creditCost;
      if (sortBy === "cost-desc") return b.creditCost - a.creditCost;
      return getOfferAverageRating(b) - getOfferAverageRating(a);
    });

  document.getElementById("marketplaceSummary").textContent =
    `${filtered.length} of ${state.offers.length} offers shown`;

  // Optional enhancement: category-based recommendation banner
  const bookedCategories = new Set(
    state.bookings
      .filter((b) => b.learnerId === state.activeMemberId)
      .map((b) => state.offers.find((o) => o.id === b.offerId)?.category)
      .filter(Boolean)
  );
  const recBanner = document.getElementById("recommendedBanner");
  if (bookedCategories.size > 0) {
    const recOffer = state.offers.find(
      (o) =>
        bookedCategories.has(o.category) &&
        o.mentorId !== state.activeMemberId &&
        getOpenSlots(o).length > 0
    );
    if (recOffer) {
      recBanner.classList.remove("hidden");
      recBanner.innerHTML = `✨ <strong>Recommended for you</strong> based on your interest in <strong>${escapeHtml(
        recOffer.category
      )}</strong>: "${escapeHtml(recOffer.title)}" (${recOffer.creditCost} credits)`;
    } else {
      recBanner.classList.add("hidden");
    }
  } else {
    recBanner.classList.add("hidden");
  }

  const grid = document.getElementById("offersGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No skill offers match your search or filters. Try clearing them.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((offer) => {
      const mentor = getMember(offer.mentorId);
      const openSlots = getOpenSlots(offer);
      const isFullyBooked = openSlots.length === 0;
      const isOwnOffer = offer.mentorId === state.activeMemberId;
      const avg = getOfferAverageRating(offer);
      const ratingLabel = offer.ratings.length > 0 ? `★ ${avg} (${offer.ratings.length})` : "★ New";

      return `
        <article class="card offer-card">
          <div>
            <div class="offer-top">
              <div class="badge-row">
                <span class="badge badge-primary">${escapeHtml(offer.category)}</span>
                <span class="badge">${escapeHtml(offer.level)}</span>
              </div>
              ${
                isFullyBooked
                  ? `<span class="badge badge-danger">Fully Booked</span>`
                  : `<span class="badge badge-success">${openSlots.length} open slot${openSlots.length === 1 ? "" : "s"}</span>`
              }
            </div>
            <h3 class="offer-title">${escapeHtml(offer.title)}</h3>
            <p class="offer-mentor">Mentor: <strong>${escapeHtml(mentor.name)}</strong>${isOwnOffer ? " (You)" : ""}</p>
          </div>

          <div>
            <div class="offer-meta">
              <span>⏱ ${offer.duration} min</span>
              <span>${ratingLabel}</span>
            </div>
            <div class="offer-footer" style="margin-top: 12px;">
              <span class="cost-tag">${offer.creditCost} credit${offer.creditCost === 1 ? "" : "s"}</span>
              <button
                type="button"
                class="btn ${isFullyBooked ? "btn-outline" : "btn-primary"} btn-sm book-offer-btn"
                data-offer-id="${offer.id}"
                ${isFullyBooked ? "disabled" : ""}
              >
                ${isFullyBooked ? "Fully Booked" : isOwnOffer ? "Your Offer" : "View & Book"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWallet() {
  const memberId = state.activeMemberId;
  const entries = state.ledger
    .filter((e) => e.memberId === memberId)
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const sum = entries.reduce((acc, e) => acc + e.amount, 0);
  const balance = STARTING_CREDITS + sum;
  const earned = entries.filter((e) => e.type === "earning").reduce((acc, e) => acc + e.amount, 0);
  const netSpent = entries
    .filter((e) => e.type === "booking" || e.type === "refund")
    .reduce((acc, e) => acc + e.amount, 0);

  document.getElementById("walletBalance").textContent = balance;
  document.getElementById("walletEarned").textContent = `+${earned}`;
  document.getElementById("walletSpent").textContent = netSpent;
  document.getElementById("walletReconcileNote").textContent =
    `10 + (${sum}) = ${balance} credits`;
  document.getElementById("ledgerCountLabel").textContent =
    `${entries.length} transaction${entries.length === 1 ? "" : "s"}`;

  const tbody = document.getElementById("ledgerTableBody");
  if (entries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="muted">No transactions yet. Your starting balance is 10 credits.</td></tr>`;
    return;
  }

  tbody.innerHTML = entries
    .map((entry) => {
      const sign = entry.amount >= 0 ? "+" : "";
      const amountClass = entry.amount >= 0 ? "text-success" : "text-danger";
      const badgeClass =
        entry.type === "earning"
          ? "badge-success"
          : entry.type === "refund"
          ? "badge-warning"
          : "badge-primary";
      return `
        <tr>
          <td>${escapeHtml(formatDateTime(entry.date))}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(entry.type)}</span></td>
          <td><strong>${escapeHtml(entry.bookingId)}</strong> &mdash; ${escapeHtml(entry.sessionTitle)}</td>
          <td>${escapeHtml(entry.note)}</td>
          <td class="text-right ${amountClass}"><strong>${sign}${entry.amount}</strong></td>
        </tr>
      `;
    })
    .join("");
}

function renderMySessions() {
  const memberId = state.activeMemberId;
  const sessions = state.bookings
    .filter((b) => b.learnerId === memberId)
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  const activeCount = sessions.filter((b) => b.status === "Booked").length;
  document.getElementById("activeBookingsPill").textContent =
    `Active: ${activeCount} / ${MAX_ACTIVE_BOOKINGS}`;

  const container = document.getElementById("mySessionsList");
  if (sessions.length === 0) {
    container.innerHTML = `<div class="empty-state">You have not booked any sessions yet. Visit the Skill Marketplace to book one!</div>`;
    return;
  }

  container.innerHTML = sessions
    .map((b) => {
      const mentor = getMember(b.mentorId);
      const statusBadge =
        b.status === "Completed"
          ? "badge-success"
          : b.status === "Cancelled"
          ? "badge-danger"
          : "badge-primary";

      let actionsHtml = "";
      if (b.status === "Booked") {
        const msUntil = new Date(b.startTime).getTime() - Date.now();
        const refundPreview = msUntil >= TWO_HOURS_MS ? b.credits : Math.floor(b.credits * 0.5);
        actionsHtml = `
          <button type="button" class="btn btn-danger btn-sm cancel-booking-btn" data-booking-id="${b.id}">
            Cancel (Refund ${refundPreview})
          </button>
        `;
      } else if (b.status === "Completed") {
        if (b.rating === null) {
          actionsHtml = `
            <div class="rating-stars" aria-label="Rate this session">
              <span class="muted">Rate:</span>
              ${[1, 2, 3, 4, 5]
                .map(
                  (n) =>
                    `<button type="button" class="star-btn rate-booking-btn" data-booking-id="${b.id}" data-stars="${n}">${n}★</button>`
                )
                .join("")}
            </div>
          `;
        } else {
          actionsHtml = `<span class="badge badge-warning">Rated ${b.rating} ★</span>`;
        }
      }

      return `
        <div class="card session-item">
          <div class="session-main">
            <h4>${escapeHtml(b.skillTitle)} <span class="badge ${statusBadge}">${b.status}</span></h4>
            <div class="session-details">
              <span>ID: <strong>${escapeHtml(b.id)}</strong></span>
              <span>Mentor: ${escapeHtml(mentor.name)}</span>
              <span>When: ${escapeHtml(formatDateTime(b.startTime))} (${b.duration} min)</span>
              <span>Cost: ${b.credits} credit${b.credits === 1 ? "" : "s"}</span>
            </div>
          </div>
          <div class="session-actions">${actionsHtml}</div>
        </div>
      `;
    })
    .join("");
}

function renderMentorDesk() {
  const mentorId = state.activeMemberId;

  // Pending slots in create form
  const pendingList = document.getElementById("pendingSlotsList");
  if (pendingNewSlots.length === 0) {
    pendingList.innerHTML = `<li class="muted">No time slots added yet.</li>`;
  } else {
    pendingList.innerHTML = pendingNewSlots
      .map(
        (iso, idx) => `
        <li class="pending-slot-item">
          <span>${escapeHtml(formatDateTime(iso))}</span>
          <button type="button" class="btn btn-ghost btn-sm remove-pending-slot-btn" data-index="${idx}">Remove</button>
        </li>
      `
      )
      .join("");
  }

  // Bookings on mentor's offers, sorted by start time
  const mentorBookings = state.bookings
    .filter((b) => b.mentorId === mentorId)
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  const bookingsContainer = document.getElementById("mentorBookingsList");
  if (mentorBookings.length === 0) {
    bookingsContainer.innerHTML = `<div class="empty-state">No learners have booked your offers yet.</div>`;
  } else {
    bookingsContainer.innerHTML = mentorBookings
      .map((b) => {
        const learner = getMember(b.learnerId);
        const statusBadge =
          b.status === "Completed"
            ? "badge-success"
            : b.status === "Cancelled"
            ? "badge-danger"
            : "badge-primary";
        const canCompleteNow = b.status === "Booked" && Date.now() >= new Date(b.startTime).getTime();

        return `
          <div class="mentor-offer-row">
            <div>
              <strong>${escapeHtml(b.skillTitle)}</strong>
              <span class="badge ${statusBadge}">${b.status}</span>
              <div class="muted">
                ${escapeHtml(b.id)} &bull; Learner: ${escapeHtml(learner.name)} &bull;
                ${escapeHtml(formatDateTime(b.startTime))} &bull; +${b.credits} credits
              </div>
            </div>
            <div>
              ${
                b.status === "Booked"
                  ? `<button type="button" class="btn ${canCompleteNow ? "btn-primary" : "btn-outline"} btn-sm complete-booking-btn" data-booking-id="${b.id}">
                      Mark Completed
                    </button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Mentor's published offers
  const myOffers = state.offers.filter((o) => o.mentorId === mentorId);
  const offersContainer = document.getElementById("mentorOffersList");
  if (myOffers.length === 0) {
    offersContainer.innerHTML = `<div class="empty-state">You have not published any offers yet.</div>`;
  } else {
    offersContainer.innerHTML = myOffers
      .map((o) => {
        const openCount = getOpenSlots(o).length;
        return `
          <div class="mentor-offer-row">
            <div>
              <strong>${escapeHtml(o.title)}</strong>
              <div class="muted">${escapeHtml(o.category)} &bull; ${escapeHtml(o.level)} &bull; ${o.duration}m &bull; ${o.creditCost} credits</div>
            </div>
            <span class="badge ${openCount > 0 ? "badge-success" : "badge-danger"}">
              ${openCount > 0 ? `${openCount} open` : "Fully Booked"}
            </span>
          </div>
        `;
      })
      .join("");
  }
}

function openBookingModal(offerId) {
  activeModalOfferId = offerId;
  document.getElementById("bookingModalError").classList.add("hidden");
  document.getElementById("bookingModalSuccess").classList.add("hidden");
  renderBookingModal(offerId);
  document.getElementById("bookingModal").classList.remove("hidden");
}

function closeBookingModal() {
  activeModalOfferId = null;
  document.getElementById("bookingModal").classList.add("hidden");
}

function renderBookingModal(offerId) {
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return;

  const mentor = getMember(offer.mentorId);
  document.getElementById("bookingModalTitle").textContent = offer.title;
  document.getElementById("bookingModalSubtitle").textContent =
    `Mentor: ${mentor.name} • ${offer.duration} min • ${offer.creditCost} credit(s)`;

  document.getElementById("bookingModalMeta").innerHTML = `
    <span class="badge badge-primary">${escapeHtml(offer.category)}</span>
    <span class="badge">${escapeHtml(offer.level)}</span>
    <span class="badge">Your Balance: ${getMemberBalance(state.activeMemberId)} credits</span>
  `;

  const slotsList = document.getElementById("bookingSlotsList");
  const sortedSlots = offer.slots
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  if (sortedSlots.length === 0) {
    slotsList.innerHTML = `<div class="empty-state">No time slots available for this offer.</div>`;
    return;
  }

  const nowMs = Date.now();
  slotsList.innerHTML = sortedSlots
    .map((slot) => {
      const isPast = new Date(slot.startTime).getTime() <= nowMs;
      const isTaken = Boolean(slot.bookedByBookingId);
      const statusLabel = isTaken ? "Booked" : isPast ? "Past" : "Available";

      return `
        <div class="slot-option">
          <div>
            <strong>${escapeHtml(formatDateTime(slot.startTime))}</strong>
            <div class="muted">${statusLabel}</div>
          </div>
          <button
            type="button"
            class="btn ${isTaken || isPast ? "btn-outline" : "btn-primary"} btn-sm confirm-slot-btn"
            data-offer-id="${offer.id}"
            data-slot-id="${slot.id}"
          >
            ${isTaken ? "Taken" : isPast ? "Past" : `Book (${offer.creditCost} cr)`}
          </button>
        </div>
      `;
    })
    .join("");
}

// -------------------- CSV Export --------------------
function exportLedgerCsv() {
  const member = getMember(state.activeMemberId);
  const entries = state.ledger.filter((e) => e.memberId === state.activeMemberId);
  const rows = [
    ["Date", "Type", "BookingID", "Session", "Note", "Amount"],
    ...entries.map((e) => [
      e.date,
      e.type,
      e.bookingId,
      `"${e.sessionTitle.replaceAll('"', '""')}"`,
      `"${e.note.replaceAll('"', '""')}"`,
      e.amount
    ])
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `skillswap-ledger-${member.name.toLowerCase().replaceAll(" ", "-")}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// -------------------- Event Wiring --------------------
function initEvents() {
  // Theme toggle
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("themeToggleBtn").textContent = "☀ Light";
  }

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    document.getElementById("themeToggleBtn").textContent = isDark ? "☀ Light" : "🌙 Dark";
  });

  // Member switcher
  document.getElementById("memberSelect").addEventListener("change", (e) => {
    state.activeMemberId = e.target.value;
    saveState();
    renderAll();
    showToast(`Switched to ${getMember(state.activeMemberId).name}`);
  });

  // Reset demo
  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    state = createInitialState();
    pendingNewSlots = [];
    saveState();
    closeBookingModal();
    renderAll();
    showToast("Demo data restored to starting state.");
  });

  // Navigation tabs
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentView = tab.dataset.view;
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      document.getElementById(`view-${currentView}`).classList.add("active");
    });
  });

  // Marketplace filters
  ["searchInput", "categoryFilter", "levelFilter", "sortSelect"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderMarketplace);
    document.getElementById(id).addEventListener("change", renderMarketplace);
  });

  // Open booking modal
  document.getElementById("offersGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".book-offer-btn");
    if (!btn) return;
    openBookingModal(btn.dataset.offerId);
  });

  // Close modal
  document.getElementById("closeModalBtn").addEventListener("click", closeBookingModal);
  document.getElementById("closeModalBackdrop").addEventListener("click", closeBookingModal);

  // Confirm slot booking
  document.getElementById("bookingSlotsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".confirm-slot-btn");
    if (!btn) return;
    const result = bookSlot(btn.dataset.offerId, btn.dataset.slotId, state.activeMemberId);
    const errBox = document.getElementById("bookingModalError");
    const okBox = document.getElementById("bookingModalSuccess");

    if (!result.ok) {
      okBox.classList.add("hidden");
      errBox.textContent = result.error;
      errBox.classList.remove("hidden");
      showToast(result.error, "error");
      return;
    }

    errBox.classList.add("hidden");
    okBox.textContent = `Confirmed! Booking ID: ${result.booking.id}. ${result.booking.credits} credit(s) deducted.`;
    okBox.classList.remove("hidden");
    showToast(`Booked ${result.booking.id} successfully!`);
    renderAll();
  });

  // Cancel & Rate in My Sessions
  document.getElementById("mySessionsList").addEventListener("click", (e) => {
    const cancelBtn = e.target.closest(".cancel-booking-btn");
    if (cancelBtn) {
      const res = cancelBooking(cancelBtn.dataset.bookingId, state.activeMemberId);
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(
        `Session cancelled. Refunded ${res.refundAmount} credit(s) (${res.isFullRefund ? "100%" : "50%"}).`
      );
      renderAll();
      return;
    }

    const rateBtn = e.target.closest(".rate-booking-btn");
    if (rateBtn) {
      const res = rateBooking(
        rateBtn.dataset.bookingId,
        state.activeMemberId,
        rateBtn.dataset.stars
      );
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(`Thank you! Rated ${rateBtn.dataset.stars} ★.`);
      renderAll();
    }
  });

  // Export CSV
  document.getElementById("exportCsvBtn").addEventListener("click", exportLedgerCsv);

  // Mentor Desk: add/remove pending slots
  document.getElementById("addSlotBtn").addEventListener("click", () => {
    const input = document.getElementById("newSlotInput");
    const errEl = document.getElementById("createOfferError");
    if (!input.value) {
      errEl.textContent = "Please choose a date and time before adding a slot.";
      errEl.classList.remove("hidden");
      return;
    }
    const ms = new Date(input.value).getTime();
    if (Number.isNaN(ms) || ms <= Date.now()) {
      errEl.textContent = "Time slot must be in the future.";
      errEl.classList.remove("hidden");
      return;
    }
    errEl.classList.add("hidden");
    pendingNewSlots.push(new Date(ms).toISOString());
    input.value = "";
    renderMentorDesk();
  });

  document.getElementById("pendingSlotsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-pending-slot-btn");
    if (!btn) return;
    pendingNewSlots.splice(Number(btn.dataset.index), 1);
    renderMentorDesk();
  });

  // Mentor Desk: create offer submit
  document.getElementById("createOfferForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("createOfferError");
    const res = createOffer({
      title: document.getElementById("offerTitle").value,
      category: document.getElementById("offerCategory").value,
      level: document.getElementById("offerLevel").value,
      duration: document.getElementById("offerDuration").value,
      creditCost: document.getElementById("offerCost").value,
      slotIsoStrings: pendingNewSlots,
      mentorId: state.activeMemberId
    });

    if (!res.ok) {
      errEl.textContent = res.error;
      errEl.classList.remove("hidden");
      showToast(res.error, "error");
      return;
    }

    errEl.classList.add("hidden");
    e.target.reset();
    document.getElementById("offerCost").value = "2";
    pendingNewSlots = [];
    renderAll();
    showToast(`Published "${res.offer.title}" to the marketplace!`);
  });

  // Mentor Desk: complete session
  document.getElementById("mentorBookingsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".complete-booking-btn");
    if (!btn) return;
    const res = completeBooking(btn.dataset.bookingId, state.activeMemberId);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    showToast(`Session marked Completed! +${res.earned} credit(s) added to your wallet.`);
    renderAll();
  });
}

initEvents();
renderAll();
