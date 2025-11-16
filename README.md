API Rate Limiter + Throttler (Node.js + Redis)
Overview

This project demonstrates Rate Limiting and Throttling mechanisms for API request control using Express.js and Redis.
It includes a simple frontend interface (HTML + JS) that allows you to hit three sample APIs (/api1, /api2, /api3) and toggle between two modes:

Rate Limiting Mode: Blocks requests exceeding 20 calls per minute per IP.

Throttling Mode: Allows requests but delays them progressively when the limit is exceeded.

🧩 Features

⚙️ Rate Limiting: Enforces a strict per-IP cap of 20 requests/minute.

🕒 Throttling: Gradually delays responses instead of rejecting them.

🔁 Mode Toggle: Switch dynamically between Limit and Throttle using the frontend button.

🧠 Redis Integration: Stores request counts and TTLs efficiently.

💻 Interactive Frontend: Built-in test page to visualize API responses.

🗂️ Project Structure
project/
│
├── server.js           # Express server setup
├── redis-client.js     # Redis connection client
└── index.html          # Frontend interface

⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/<your-username>/api-rate-limiter-throttler.git
cd api-rate-limiter-throttler

2. Install dependencies
npm install express redis

3. Set up Redis

You must have Redis running locally or remotely.
If not installed, use:

sudo apt install redis-server
redis-server


Update redis-client.js with your Redis configuration if needed.

Example redis-client.js:

const Redis = require('ioredis');
const redis = new Redis(); // default localhost:6379
module.exports = redis;

4. Run the server
node server.js


You should see:

Server running on port 3000

5. Open the app

In your browser, visit:

http://localhost:3000/

🧠 How It Works
🧾 Rate Limiting

Each client IP is tracked in Redis with a TTL of 60 seconds.
If more than 20 requests are made within that window:

The server responds with HTTP 503 and an error message.

🕹️ Throttling

When switched to throttling mode:

Requests beyond the 20-request threshold are delayed.

Delay grows linearly with the number of extra requests (e.g., 200 ms × over-limit count).

🖱️ Frontend Controls
Button	Function
Hit API 1/2/3	Sends a POST request to /api1, /api2, or /api3.
Switch to Throttle Mode / Switch to Limit Mode	Toggles backend mode between throttling and rate limiting.

The output console (<pre> box) displays:

✅ Response type (ok or error)

📊 Calls made

⏱️ TTL remaining

🐢 Delay (if throttling)

🧪 Example Output
API 1 [LIMIT] → OK | Calls: 10 | TTL: 45s
API 1 [LIMIT] → ERROR | Calls: 21 | TTL: 60s
Mode switched to: THROTTLE
API 1 [THROTTLE] → Delay: 600ms | Calls: 23 | TTL: 30s

🚀 Future Improvements

Add user authentication and per-user limits.

Make delay curve exponential for smoother throttling.

Visualize request rate graphs in frontend.

Use Nginx or Cloudflare integration for production-grade rate control.

📜 License

This project is released under the MIT License.
Free to use, modify, and distribute with attribution.

🧑‍💻 Author

Arush Maurya
B.Tech CSE Student • Developer • Building scalable web systems
💡 "Control the flow before it controls your server."
