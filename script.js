const calendarBody = document.getElementById("calendarBody");
const monthYear = document.getElementById("monthYear");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const eventDetails = document.getElementById("eventDetails");

const monthNames = [ "January", "February", "March", "April", "May", "June",
                     "July", "August", "September", "October", "November", "December" ];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Your events keyed by "YYYY-MM-DD"
const events = {
  "2025-07-10": { title: "Football Championship", time: "4-7 PM", venue: "Stadium", description: "Teams compete." },
  "2025-07-14": { title: "Basketball Tournament", time: "2-6 PM", venue: "Sports Hall", description: "3v3 basketball." },
  "2025-07-17": { title: "Swimming Practice", time: "10-12 AM", venue: "Pool", description: "Relay practice." },
  "2025-07-20": { title: "Badminton Match", time: "3-5 PM", venue: "Court 2 & 3", description: "Friendly session." },
  "2025-07-25": { title: "Awards Night", time: "7-9 PM", venue: "Auditorium", description: "Celebration event." },

  "2025-08-05": { title: "Soccer Skills Workshop", time: "1-3 PM", venue: "Main Field", description: "Learn soccer techniques." },
  "2025-08-12": { title: "Tennis Doubles Tournament", time: "5-7 PM", venue: "Tennis Courts", description: "Friendly doubles tournament." },
  "2025-08-18": { title: "Soccer Skills Workshop", time: "1-3 PM", venue: "Main Field", description: "Learn soccer techniques." },
  "2025-08-24": { title: "Tennis Doubles Tournament", time: "5-7 PM", venue: "Tennis Courts", description: "Friendly doubles tournament." }
};

let currentDate = new Date();

function renderCalendar(date) {
  calendarBody.innerHTML = "";

  const year = date.getFullYear();
  const month = date.getMonth();
  monthYear.textContent = `${monthNames[month]} ${year}`;

  // Days header
  dayNames.forEach(day => {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day-name";
    dayDiv.textContent = day;
    calendarBody.appendChild(dayDiv);
  });

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) calendarBody.appendChild(document.createElement("div"));

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  for (let day = 1; day <= lastDate; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    const dateDiv = document.createElement("div");
    dateDiv.textContent = day;

    if (events[dateStr]) {
      dateDiv.classList.add("highlighted-date");
      dateDiv.addEventListener("click", () => showEvent(dateStr, dateDiv));
    }

    if (dateStr === todayStr) {
      dateDiv.classList.add("today");
    }

    calendarBody.appendChild(dateDiv);
  }
}


let lastSelected = null;

function showEvent(dateStr, elem) {
  if (lastSelected) lastSelected.classList.remove("selected-date");
  elem.classList.add("selected-date");
  lastSelected = elem;

  const ev = events[dateStr];
  eventDetails.innerHTML = `
    <h3>${ev.title} (${dateStr})</h3>
    <p><strong>Time:</strong> ${ev.time}</p>
    <p><strong>Venue:</strong> ${ev.venue}</p>
    <p>${ev.description}</p>
  `;
}

prevBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
  eventDetails.innerHTML = "";
  lastSelected = null;
};
nextBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
  eventDetails.innerHTML = "";
  lastSelected = null;
};

renderCalendar(currentDate);
