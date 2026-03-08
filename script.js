const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const calendarDiv = document.getElementById("calendar");
const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
];
months.forEach((m, i) => {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = m;
    monthSelect.appendChild(option);
});
for (let y = 2000; y <= 2035; y++) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    yearSelect.appendChild(option);
}
const today = new Date();
monthSelect.value = today.getMonth();
yearSelect.value = today.getFullYear();
function generateCalendar(month, year) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let table = "<table>";
    table += "<tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>";
    let date = 1;
    for (let i = 0; i < 6; i++) {
        table += "<tr>";
        for (let j = 0; j < 7; j++) {
            if (i === 0 && j < firstDay) {
                table += "<td></td>";
            } else if (date > daysInMonth) {
                table += "<td></td>";
            } else {
                const now = new Date();
                const isToday =
                    date === now.getDate() &&
                    month === now.getMonth() &&
                    year === now.getFullYear();

                table += `<td class="${isToday ? "today" : ""}">${date}</td>`;
                date++;
            }
        }
        table += "</tr>";
    }
    table += "</table>";
    calendarDiv.innerHTML = table;
}
generateCalendar(monthSelect.value, yearSelect.value);
const colors = ["#f8d7da", "#d4edda", "#d1ecf1", "#fff3cd", "#e2e3e5"];
document.getElementById("bgBtn").addEventListener("click", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
monthSelect.addEventListener("change", () => {
    generateCalendar(monthSelect.value, yearSelect.value);
});
yearSelect.addEventListener("change", () => {
    generateCalendar(monthSelect.value, yearSelect.value);
});
monthSelect.addEventListener("mouseover", () => {
    generateCalendar(monthSelect.value, yearSelect.value);
});
yearSelect.addEventListener("mouseover", () => {
    generateCalendar(monthSelect.value, yearSelect.value);
});