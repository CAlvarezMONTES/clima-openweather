# Clima • OpenWeather (Single Page)

Este proyecto es una **página web de una sola página (SPA)** que permite consultar el clima actual y el pronóstico de 5 días para cualquier ciudad del mundo, utilizando la **API pública de OpenWeatherMap**.

##  Características
- **Búsqueda por ciudad** para obtener clima actual.
- **Pronóstico de 5 días**, mostrando temperatura, iconos y descripción.
- **Diseño responsive** y visual moderno.
- **Manejo de errores** si la ciudad no existe o hay problemas con la API.

##  Tecnologías utilizadas
- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **API OpenWeatherMap**
- **Git & GitHub** para control de versiones

##  Estructura del proyecto
```
clima-openweather/
│
├── index.html      # Página principal
├── styles.css      # Estilos
├── app.js          # Lógica de llamadas a la API y renderizado
└── README.md       # Documentación del proyecto
```

##  Requisitos
- Navegador web moderno
- Extensión **Live Server** en VS Code (opcional pero recomendada)
- **API Key** gratuita de [OpenWeatherMap](https://openweathermap.org/api)

##  Instalación y ejecución
1. Clona o descarga este repositorio:
   ```bash
   git clone https://github.com/CAlvarezMontes/clima-openweather.git
   ```
2. Abre la carpeta en Visual Studio Code.
3. Reemplaza `API_KEY` en `app.js` con tu clave de OpenWeatherMap.
4. Abre `index.html` con Live Server (clic derecho → Open with Live Server).

##  Uso
1. Escribe el nombre de una ciudad (ejemplo: `Mexico`).
2. Presiona **Buscar**.
3. Se mostrará:
   - Temperatura actual
   - Descripción e icono del clima
   - Sensación térmica, humedad y velocidad del viento
   - Pronóstico de 5 días

##  Ejemplo de consulta
```
Ciudad: Mexico
Temperatura: 29°C
Clima: cielo claro
Pronóstico: temperaturas y condiciones para los próximos 5 días
```

##  Flujo de trabajo (Git Flow)
- `main` → versión estable lista para entrega
- `develop` → integración de cambios en desarrollo
- `feature/...` → nuevas funcionalidades
- Commits con mensajes descriptivos
- Pull Requests para integración

##  Licencia
Uso académico y educativo.