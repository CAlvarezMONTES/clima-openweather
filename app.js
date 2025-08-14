const API_KEY = "7d0e3c4895b7768e7a8dd0775120fec0"; 

const $ = (sel) => document.querySelector(sel);
const statusEl = $("#status");
const currentEl = $("#current-content");
const forecastEl = $("#forecast-content");
const form = $("#city-form");
const input = $("#city-input");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (!city) return;
  clearUI();
  setStatus("Buscando clima...");

  try {
    const [current, forecast] = await Promise.all([
      getCurrentWeather(city),
      getForecast(city),
    ]);

    renderCurrent(current);
    renderForecast(forecast);
    setStatus(`Listo: ${current.name}, ${current.sys?.country ?? ""}`);
  } catch (err) {
    console.error(err);
    setStatus("No se pudo obtener el clima. Revisa la ciudad o tu API Key.", true);
  }
});

function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("bad", isError);
}

function clearUI() {
  currentEl.innerHTML = "";
  forecastEl.innerHTML = "";
  setStatus("");
}

async function getCurrentWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error en clima actual");
  return res.json();
}

async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error en pronóstico");
  return res.json();
}

function renderCurrent(data) {
  const temp = Math.round(data.main.temp);
  const feels = Math.round(data.main.feels_like);
  const desc = data.weather?.[0]?.description ?? "";
  const icon = data.weather?.[0]?.icon ?? "01d";
  const hum = data.main.humidity;
  const wind = data.wind.speed;

  currentEl.innerHTML = `
    <div class="card-mini">
      <div class="metric">${temp}°C</div>
      <div class="label">Temperatura</div>
    </div>
    <div class="card-mini">
      <img alt="${desc}" src="https://openweathermap.org/img/wn/${icon}@2x.png" />
      <div class="label" style="text-transform: capitalize">${desc}</div>
    </div>
    <div class="card-mini">
      <div class="metric">${feels}°C</div>
      <div class="label">Sensación térmica</div>
    </div>
    <div class="card-mini">
      <div class="metric">${hum}%</div>
      <div class="label">Humedad</div>
    </div>
    <div class="card-mini">
      <div class="metric">${wind} m/s</div>
      <div class="label">Viento</div>
    </div>
  `;
}

function renderForecast(data) {
  const byDay = {};
  for (const item of data.list) {
    const [date, time] = item.dt_txt.split(" ");
    if (time === "12:00:00" && !byDay[date]) {
      byDay[date] = item;
    }
  }
  const days = Object.entries(byDay).slice(0, 5);

  if (days.length === 0) {
    forecastEl.innerHTML = `<p>No hay datos de pronóstico disponibles.</p>`;
    return;
  }

  forecastEl.innerHTML = days
    .map(([date, item]) => {
      const d = new Date(date + "T00:00:00");
      const dayName = d.toLocaleDateString("es-MX", { weekday: "long", day: "2-digit", month: "short" });
      const t = Math.round(item.main.temp);
      const desc = item.weather?.[0]?.description ?? "";
      const icon = item.weather?.[0]?.icon ?? "01d";
      return `
        <div class="card-mini">
          <div class="label" style="text-transform: capitalize">${dayName}</div>
          <img alt="${desc}" src="https://openweathermap.org/img/wn/${icon}@2x.png" />
          <div class="metric">${t}°C</div>
          <div class="label" style="text-transform: capitalize">${desc}</div>
        </div>
      `;
    })
    .join("");
}
