Frontend:

- the frontend is built with React and TypeScript, using Vite for fast development and builds.
- UI is implemented with Material UI (MUI) components and icons, while React Router handles client-side routing and protected routes.
- Recharts is used to visualize forecast and statistics data in charts. Code quality is maintained with ESLint and TypeScript tooling.

Backend:

- the backend is implemented in ASP.NET Core (.NET 10) using Entity Framework Core with a PostgreSQL database.
- authentication and authorization are handled via JWT Bearer authentication and ASP.NET Core Identity.
- AutoMapper is used for clean DTO mapping, and Swagger (Swashbuckle) provides API documentation and testing support.



How to Run the Application (Localhost)

Requirements:

Node.js (LTS)
.NET SDK 10.0
Docker & Docker Compose

Start PostgreSQL
----------------

docker compose up -d

Host: localhost:5432

DB: weatherappDB
User: postgres
Password: postgres

Backend config:
----------------
In backend/WeatherApp.API/ create appsettings.Development.json by copying the example file:
appsettings.Development.example.json → appsettings.Development.json

Set:

OpenWeather:ApiKey = your OpenWeather API key
Jwt:SigningKey = long random string (32+ chars)

Run Backend
---------------

cd backend/WeatherApp.API

dotnet run

API: http://localhost:5022
Swagger: http://localhost:5022/swagger/index.html

Run Frontend
--------------

cd frontend/WeatherAppFE

npm install
npm run dev

Frontend: http://localhost:5173/



Application Flow:

Start PostgreSQL → Backend → Frontend
Open frontend URL
Register/Login
Search weather forecast
View history and statistics


Notes
-------

JWT authentication (HTTP-only cookies)
OpenWeather API for weather data
PostgreSQL for persistence
