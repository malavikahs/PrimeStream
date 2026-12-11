# PrimeStream – OTT streaming platform (demo)
Backend: Spring Boot 3 / Java 17 / MySQL (DB `prime_stream_db`, auto-created). Frontend: React + Vite.
## Run
1. Start MySQL. Set `DB_USER` / `DB_PASS` if not root/root.
2. `cd backend && mvn spring-boot:run` (seeds 200 movies, 100 series, demo admin `admin@primestream.com` / `admin123`)
3. `cd frontend && npm install && npm run dev` → http://localhost:5173
Videos are Google's public sample videos; posters are picsum.photos placeholders. Payments are simulated.
