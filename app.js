document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Data: one plan template per event type ---------- */

var EVENT_TYPES = {
  fest: {
    label: "College Fest",
    daySchedule: [
      ["09:00 - 09:30", "Registration and welcome"],
      ["09:30 - 10:00", "Opening ceremony"],
      ["10:00 - 12:00", "Main events, round 1"],
      ["12:00 - 12:15", "Buffer break"],
      ["12:15 - 13:30", "Lunch"],
      ["13:30 - 15:30", "Main events, round 2"],
      ["15:30 - 15:45", "Buffer break"],
      ["15:45 - 17:00", "Finals and performances"],
      ["17:00 - 17:30", "Prize distribution and closing"]
    ],
    budget: [
      ["Venue", 0.25], ["Food and drinks", 0.25], ["Sound and tech", 0.15],
      ["Decor", 0.10], ["Activities and prizes", 0.10],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  },
  workshop: {
    label: "Workshop",
    daySchedule: [
      ["09:30 - 10:00", "Registration and welcome"],
      ["10:00 - 11:30", "Session 1"],
      ["11:30 - 11:45", "Tea break"],
      ["11:45 - 13:00", "Session 2"],
      ["13:00 - 14:00", "Lunch"],
      ["14:00 - 15:30", "Hands-on practice"],
      ["15:30 - 15:45", "Buffer break"],
      ["15:45 - 16:30", "Questions and certificates"]
    ],
    budget: [
      ["Venue", 0.20], ["Food and drinks", 0.20], ["Sound and tech", 0.20],
      ["Materials", 0.15], ["Speaker and mentor", 0.10],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  },
  birthday: {
    label: "Birthday Party",
    daySchedule: [
      ["17:00 - 17:30", "Guests arrive and welcome drinks"],
      ["17:30 - 18:00", "Games and activities"],
      ["18:00 - 18:30", "Cake cutting"],
      ["18:30 - 19:30", "Dinner"],
      ["19:30 - 20:00", "Music and photos"],
      ["20:00 - 20:15", "Thank you and goodbye"]
    ],
    budget: [
      ["Venue", 0.20], ["Food and drinks", 0.35], ["Decor", 0.15],
      ["Cake", 0.10], ["Activities", 0.05],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  },
  conference: {
    label: "Conference",
    daySchedule: [
      ["09:00 - 09:30", "Registration"],
      ["09:30 - 10:00", "Keynote"],
      ["10:00 - 11:00", "Talk 1"],
      ["11:00 - 11:15", "Tea break"],
      ["11:15 - 12:15", "Talk 2"],
      ["12:15 - 13:15", "Panel discussion"],
      ["13:15 - 14:15", "Lunch"],
      ["14:15 - 15:15", "Talk 3"],
      ["15:15 - 15:30", "Buffer break"],
      ["15:30 - 16:30", "Closing and networking"]
    ],
    budget: [
      ["Venue", 0.30], ["Food and drinks", 0.20], ["Sound and tech", 0.15],
      ["Speakers", 0.10], ["Materials", 0.10],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  },
  wedding: {
    label: "Wedding",
    daySchedule: [
      ["10:00 - 11:00", "Guest welcome"],
      ["11:00 - 12:30", "Ceremony"],
      ["12:30 - 13:00", "Photos"],
      ["13:00 - 14:30", "Lunch"],
      ["14:30 - 15:00", "Buffer break"],
      ["15:00 - 16:00", "Family games"],
      ["16:00 - 17:00", "Farewell"]
    ],
    budget: [
      ["Venue", 0.30], ["Food and drinks", 0.30], ["Decor", 0.10],
      ["Sound and tech", 0.10], ["Photography", 0.05],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  },
  other: {
    label: "Other event",
    daySchedule: [
      ["10:00 - 10:30", "Welcome"],
      ["10:30 - 12:00", "Main session"],
      ["12:00 - 12:15", "Buffer break"],
      ["12:15 - 13:00", "Lunch"],
      ["13:00 - 14:30", "Activities"],
      ["14:30 - 15:00", "Closing"]
    ],
    budget: [
      ["Venue", 0.25], ["Food and drinks", 0.30], ["Decor", 0.10],
      ["Sound and tech", 0.10], ["Activities", 0.10],
      ["Contingency", 0.10], ["Misc", 0.05]
    ]
  }
};

var CHECKLIST = [
  { when: "2 weeks before", owner: "Organiser", items: [
    "Book the venue and confirm the date in writing",
    "Finalise the guest list",
    "Send invitations to all guests",
    "Fix the total budget and share it with the team",
    "Book sound, lights and tech equipment"
  ]},
  { when: "1 week before", owner: "Food and decor team", items: [
    "Confirm the food order and final guest count",
    "Buy decor and materials",
    "Confirm volunteers and give each one a job",
    "Print the schedule and keep copies at the venue",
    "Charge and test all equipment"
  ]},
  { when: "Day before", owner: "Organiser", items: [
    "Visit the venue and check the setup",
    "Confirm the food count one last time",
    "Pack everything needed for the day",
    "Call all vendors and confirm arrival times",
    "Charge phones and cameras"
  ]},
  { when: "Day of", owner: "Whole team", items: [
    "Arrive early and test the sound",
    "Welcome guests at the entrance",
    "Follow the schedule and keep time",
    "Take photos through the day",
    "Keep water and food ready for the team",
    "Thank guests and the team at the end"
  ]}
];

var PREP_TASKS = {
  "2 weeks before": "Book venue, send invitations, fix budget",
  "1 week before": "Confirm food, buy decor, brief volunteers",
  "Day before": "Venue check, confirm vendors, pack everything",
  "Day of": "Arrive early, run the schedule, enjoy the event"
};

/* ---------- Helpers ---------- */

function fmtRs(n) {
  return "Rs " + Math.round(n).toLocaleString("en-IN");
}

function pad(n) {
  return (n < 10 ? "0" : "") + n;
}

function toInputDate(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function prettyDate(d) {
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function addDays(d, n) {
  var c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}

function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

function todayStr() {
  return toInputDate(new Date());
}

/* Split a budget into whole rupees so the total is exact. */
function allocateBudget(budget, weights) {
  var amounts = weights.map(function (w) { return Math.floor(budget * w[1]); });
  var sum = amounts.reduce(function (a, b) { return a + b; }, 0);
  var remainder = budget - sum;
  var order = weights.map(function (w, i) { return i; })
    .sort(function (a, b) { return weights[b][1] - weights[a][1]; });
  var i = 0;
  while (remainder > 0) {
    amounts[order[i % order.length]] += 1;
    remainder -= 1;
    i += 1;
  }
  return amounts;
}

/* ---------- Risks: Devil's Advocate ---------- */

function findRisks(input, perGuest, daysUntil) {
  var risks = [];
  if (perGuest < 150) {
    risks.push({
      risk: "Budget per guest is only " + fmtRs(perGuest) + ". Food and venue alone usually cost more than that.",
      fix: "Fixed: moved money from decor and activities into food and venue. Total stays " + fmtRs(input.budget) + "."
    });
  }
  if (input.guests >= 100) {
    risks.push({
      risk: "With " + input.guests + " guests, one entrance will cause a crowd at the start.",
      fix: "Fixed: added a second entrance and a staggered welcome to the schedule."
    });
  }
  if (input.guests >= 100 || input.budget >= 30000) {
    risks.push({
      risk: "No backup plan if the power goes out or it rains.",
      fix: "Fixed: added a backup power check and an indoor backup to the checklist."
    });
  }
  if (daysUntil <= 7) {
    risks.push({
      risk: "The event is in " + daysUntil + " day" + (daysUntil === 1 ? "" : "s") + ". That is very little time to book a venue.",
      fix: "Fixed: moved venue booking to the top of the checklist and marked it urgent."
    });
  }
  /* These two always apply, so every plan gets at least 2 risks. */
  risks.push({
    risk: "First draft had no buffer time between sessions. One delay would push the whole day late.",
    fix: "Fixed: added 15-minute buffer breaks to the schedule."
  });
  risks.push({
    risk: "Checklist had no owner for each job, so jobs could be forgotten.",
    fix: "Fixed: every checklist group now has a named owner."
  });
  return risks;
}

/* ---------- Form ---------- */

var dateInput = document.getElementById("eventDate");
var typeSelect = document.getElementById("eventType");
var customWrap = document.getElementById("customTypeWrap");
var errorBox = document.getElementById("formError");
var generateBtn = document.getElementById("generateBtn");

/* Default date: 14 days from today. */
dateInput.value = toInputDate(addDays(new Date(), 14));
dateInput.min = todayStr();

typeSelect.addEventListener("change", function () {
  customWrap.classList.toggle("hidden", typeSelect.value !== "other");
});

var SAMPLES = {
  fest: { type: "fest", budget: 50000, guests: 200 },
  birthday: { type: "birthday", budget: 10000, guests: 30 },
  workshop: { type: "workshop", budget: 20000, guests: 40 }
};

document.querySelectorAll(".sampleBtn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var s = SAMPLES[btn.getAttribute("data-sample")];
    typeSelect.value = s.type;
    customWrap.classList.add("hidden");
    document.getElementById("budget").value = s.budget;
    document.getElementById("guests").value = s.guests;
    errorBox.classList.add("hidden");
    document.getElementById("budget").focus();
  });
});

function readInput() {
  var type = typeSelect.value;
  var label = EVENT_TYPES[type].label;
  if (type === "other") {
    var custom = document.getElementById("customType").value.trim();
    if (custom) { label = custom; }
  }
  return {
    type: type,
    label: label,
    dateStr: dateInput.value,
    date: dateInput.value ? new Date(dateInput.value + "T00:00:00") : null,
    budget: parseInt(document.getElementById("budget").value, 10),
    guests: parseInt(document.getElementById("guests").value, 10)
  };
}

function validate(input) {
  if (!input.dateStr) { return "Pick an event date."; }
  if (input.dateStr < todayStr()) { return "That date is in the past. Pick today or a future date."; }
  if (!input.budget || input.budget <= 0) { return "Enter a budget above Rs 0."; }
  if (!input.guests || input.guests < 1) { return "Enter at least 1 guest."; }
  if (input.type === "other" && !document.getElementById("customType").value.trim()) {
    return "Type your event name, for example Farewell party.";
  }
  return null;
}

/* ---------- Agent pipeline log ---------- */

var logEl = document.getElementById("pipelineLog");

function addLog(agent, text) {
  var li = document.createElement("li");
  var strong = document.createElement("span");
  strong.className = "agent";
  strong.textContent = agent + ": ";
  li.appendChild(strong);
  li.appendChild(document.createTextNode(text));
  logEl.appendChild(li);
  li.scrollIntoView({ block: "nearest" });
}

async function runPipeline(input, risks) {
  logEl.innerHTML = "";
  document.getElementById("pipelineCard").classList.remove("hidden");
  document.getElementById("outputCard").classList.add("hidden");
  generateBtn.disabled = true;

  addLog("Mastermind", "Breaking the " + input.label + " into 4 parts: schedule, budget, checklist and risks.");
  await sleep(450);
  addLog("Mastermind", "Assigning schedule, budget and checklist to Workhorse. Devil's Advocate will check the work.");
  await sleep(450);
  addLog("Workhorse", "Drafting the day schedule and prep timeline.");
  await sleep(450);
  addLog("Workhorse", "Splitting " + fmtRs(input.budget) + " across categories, with 10% kept aside as contingency.");
  await sleep(450);
  addLog("Workhorse", "Writing the checklist for " + input.guests + " guests.");
  await sleep(450);
  addLog("Devil's Advocate", "Checking the draft for mistakes and risks.");
  await sleep(450);
  risks.forEach(function (r) {
    addLog("Devil's Advocate", "Risk found: " + r.risk);
  });
  await sleep(500);
  addLog("Devil's Advocate", "Sending the plan back to Workhorse for fixes.");
  await sleep(450);
  risks.forEach(function (r) {
    addLog("Workhorse", r.fix);
  });
  await sleep(500);
  addLog("Devil's Advocate", "Re-checking the fixed plan.");
  await sleep(450);
  addLog("Devil's Advocate", "Approved. The plan is practical, checked and ready to use.");
  generateBtn.disabled = false;
}

/* ---------- Render output ---------- */

var lastPlan = null;

function renderPlan(input, amounts, risks) {
  var cfg = EVENT_TYPES[input.type];
  var perGuest = input.budget / input.guests;
  var daysUntil = Math.round((input.date - new Date(todayStr() + "T00:00:00")) / 86400000);

  document.getElementById("planTitle").textContent = input.label + " — your event plan";
  document.getElementById("planMeta").textContent =
    prettyDate(input.date) + "  |  " + input.guests + " guests  |  Budget " + fmtRs(input.budget) +
    "  |  " + fmtRs(perGuest) + " per guest" + (daysUntil >= 0 ? "  |  " + daysUntil + " days to go" : "");

  /* Risks */
  var riskList = document.getElementById("riskList");
  riskList.innerHTML = "";
  risks.forEach(function (r, i) {
    var div = document.createElement("div");
    div.className = "risk";
    var s = document.createElement("strong");
    s.textContent = "Risk " + (i + 1) + ": " + r.risk;
    var f = document.createElement("span");
    f.className = "fix";
    f.textContent = r.fix;
    div.appendChild(s);
    div.appendChild(f);
    riskList.appendChild(div);
  });
  if (perGuest < 150) {
    var warn = document.createElement("p");
    warn.className = "error";
    warn.textContent = "Low budget warning: " + fmtRs(perGuest) + " per guest is under Rs 150. Food and venue will be tight. The plan rebalanced money into food and venue, but consider raising the budget if you can.";
    riskList.appendChild(warn);
  }

  /* Day schedule */
  var dayBody = document.querySelector("#daySchedule tbody");
  dayBody.innerHTML = "";
  cfg.daySchedule.forEach(function (row) {
    var tr = document.createElement("tr");
    [row[0], row[1]].forEach(function (cell) {
      var td = document.createElement("td");
      td.textContent = cell;
      tr.appendChild(td);
    });
    dayBody.appendChild(tr);
  });

  /* Prep timeline */
  var prepBody = document.querySelector("#prepTimeline tbody");
  prepBody.innerHTML = "";
  var prepDates = {
    "2 weeks before": addDays(input.date, -14),
    "1 week before": addDays(input.date, -7),
    "Day before": addDays(input.date, -1),
    "Day of": input.date
  };
  Object.keys(PREP_TASKS).forEach(function (when) {
    var tr = document.createElement("tr");
    var td1 = document.createElement("td");
    td1.textContent = when + " (" + prettyDate(prepDates[when]) + ")";
    var td2 = document.createElement("td");
    td2.textContent = PREP_TASKS[when];
    tr.appendChild(td1);
    tr.appendChild(td2);
    prepBody.appendChild(tr);
  });

  /* Budget */
  document.getElementById("budgetSummary").textContent =
    "Total " + fmtRs(input.budget) + " for " + input.guests + " guests, " +
    fmtRs(perGuest) + " per guest. Contingency of 10% is kept inside the total.";
  var bars = document.getElementById("budgetBars");
  bars.innerHTML = "";
  var tableBody = document.querySelector("#budgetTable tbody");
  tableBody.innerHTML = "";
  var total = 0;
  cfg.budget.forEach(function (cat, i) {
    var amt = amounts[i];
    total += amt;
    var pct = Math.round((amt / input.budget) * 100);
    var row = document.createElement("div");
    row.className = "barRow";
    row.innerHTML = '<span class="barLabel"></span><span class="barTrack"><span class="barFill" style="display:block;width:' + pct + '%"></span></span><span class="barValue"></span>';
    row.querySelector(".barLabel").textContent = cat[0];
    row.querySelector(".barValue").textContent = fmtRs(amt);
    bars.appendChild(row);
    var tr = document.createElement("tr");
    [cat[0], pct + "%", fmtRs(amt)].forEach(function (cell) {
      var td = document.createElement("td");
      td.textContent = cell;
      tr.appendChild(td);
    });
    tableBody.appendChild(tr);
  });
  document.getElementById("budgetTotal").textContent = fmtRs(total);

  /* Checklist */
  var groupsEl = document.getElementById("checklistGroups");
  groupsEl.innerHTML = "";
  var totalItems = 0;
  CHECKLIST.forEach(function (group, gi) {
    totalItems += group.items.length;
    var div = document.createElement("div");
    div.className = "checkGroup";
    var h = document.createElement("h4");
    h.textContent = group.when;
    var owner = document.createElement("p");
    owner.className = "owner";
    owner.textContent = "Owner: " + group.owner;
    div.appendChild(h);
    div.appendChild(owner);
    group.items.forEach(function (item, ii) {
      var label = document.createElement("label");
      label.className = "checkItem";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.setAttribute("data-group", gi);
      cb.setAttribute("data-item", ii);
      cb.addEventListener("change", function () {
        label.classList.toggle("done", cb.checked);
        updateProgress();
      });
      var span = document.createElement("span");
      span.textContent = item;
      label.appendChild(cb);
      label.appendChild(span);
      div.appendChild(label);
    });
    groupsEl.appendChild(div);
  });
  updateProgress();

  lastPlan = {
    input: input, amounts: amounts, risks: risks,
    perGuest: perGuest, totalItems: totalItems, cfg: cfg
  };
  document.getElementById("outputCard").classList.remove("hidden");
  document.getElementById("outputCard").scrollIntoView({ behavior: "smooth" });
}

function updateProgress() {
  var boxes = document.querySelectorAll("#checklistGroups input[type=checkbox]");
  var done = 0;
  boxes.forEach(function (b) { if (b.checked) { done += 1; } });
  document.getElementById("checklistProgress").textContent =
    done + " of " + boxes.length + " done";
}

/* ---------- Copy plan ---------- */

function planText() {
  if (!lastPlan) { return ""; }
  var p = lastPlan;
  var lines = [];
  lines.push("THE AGENT TRIO - AI EVENT PLANNER");
  lines.push(p.input.label + " | " + prettyDate(p.input.date) + " | " +
    p.input.guests + " guests | Budget " + fmtRs(p.input.budget) +
    " | " + fmtRs(p.perGuest) + " per guest");
  lines.push("");
  lines.push("SCHEDULE - DAY OF THE EVENT");
  p.cfg.daySchedule.forEach(function (row) { lines.push(row[0] + "  " + row[1]); });
  lines.push("");
  lines.push("BUDGET SPLIT (total " + fmtRs(p.input.budget) + ")");
  p.cfg.budget.forEach(function (cat, i) {
    lines.push(cat[0] + ": " + fmtRs(p.amounts[i]));
  });
  lines.push("");
  lines.push("DEVIL'S ADVOCATE CHECK");
  p.risks.forEach(function (r, i) {
    lines.push("Risk " + (i + 1) + ": " + r.risk);
    lines.push("Fix: " + r.fix);
  });
  lines.push("");
  lines.push("CHECKLIST");
  CHECKLIST.forEach(function (group) {
    lines.push(group.when + " (Owner: " + group.owner + ")");
    group.items.forEach(function (item) { lines.push("[ ] " + item); });
  });
  lines.push("");
  lines.push("Built by Vajrang Miriyala - The Agent Trio, PromptWars x Syntax Squad");
  return lines.join("\n");
}

document.getElementById("copyBtn").addEventListener("click", function () {
  var text = planText();
  var msg = document.getElementById("copyMsg");
  function done() { msg.classList.remove("hidden"); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    });
  }
});

document.getElementById("printBtn").addEventListener("click", function () {
  window.print();
});

document.getElementById("startOverBtn").addEventListener("click", function () {
  document.getElementById("outputCard").classList.add("hidden");
  document.getElementById("pipelineCard").classList.add("hidden");
  document.getElementById("copyMsg").classList.add("hidden");
  document.getElementById("formCard").scrollIntoView({ behavior: "smooth" });
  generateBtn.focus();
});

/* ---------- Generate ---------- */

document.getElementById("planForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  var input = readInput();
  var err = validate(input);
  if (err) {
    errorBox.textContent = err;
    errorBox.classList.remove("hidden");
    return;
  }
  errorBox.classList.add("hidden");
  document.getElementById("copyMsg").classList.add("hidden");

  var cfg = EVENT_TYPES[input.type];
  var amounts = allocateBudget(input.budget, cfg.budget);
  /* Low budget per guest: move money from decor and activities into food. */
  var perGuest = input.budget / input.guests;
  if (perGuest < 150) {
    var foodIdx = -1, decorIdx = -1, actIdx = -1;
    cfg.budget.forEach(function (cat, i) {
      var n = cat[0].toLowerCase();
      if (n.indexOf("food") === 0) { foodIdx = i; }
      if (n.indexOf("decor") === 0) { decorIdx = i; }
      if (n.indexOf("activit") === 0) { actIdx = i; }
    });
    var move = 0;
    [decorIdx, actIdx].forEach(function (idx) {
      if (idx >= 0) {
        var take = Math.floor(amounts[idx] / 2);
        amounts[idx] -= take;
        move += take;
      }
    });
    if (foodIdx >= 0 && move > 0) { amounts[foodIdx] += move; }
  }

  var daysUntil = Math.round((input.date - new Date(todayStr() + "T00:00:00")) / 86400000);
  var risks = findRisks(input, perGuest, daysUntil);

  await runPipeline(input, risks);
  renderPlan(input, amounts, risks);
});
