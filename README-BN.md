# AI Smart Hub — সেটআপ গাইড (বাংলা)

## এই প্যাকেজে কী আছে
- `index.html`: Website-এর Frontend
- `worker.js`: Gemini API-এর নিরাপদ Backend
- `wrangler.toml`: Cloudflare Worker config

## ১) Gemini API Key তৈরি
1. https://aistudio.google.com/api-keys খুলুন।
2. API key তৈরি করে কপি করুন।
3. Key কাউকে দেবেন না, `index.html`-এ বসাবেন না এবং GitHub-এ আপলোড করবেন না।

## ২) Backend ফ্রি Cloudflare Worker-এ প্রকাশ
1. https://dash.cloudflare.com/ এ অ্যাকাউন্ট খুলুন / লগইন করুন।
2. Workers & Pages → Create → Worker তৈরি করুন।
3. `worker.js`-এর সম্পূর্ণ কোড Worker editor-এ বসিয়ে Deploy করুন।
4. Worker-এর Settings → Variables and Secrets → Add → Secret নির্বাচন করুন।
5. Name দিন `GEMINI_API_KEY`, Value-তে Google AI Studio key দিন, Save করুন।
6. Worker-এর URL কপি করুন। যেমন `https://ai-smart-hub-api.YOUR-SUBDOMAIN.workers.dev`।

## ৩) Frontend-এ API URL বসানো
1. `index.html` ফাইল খুলুন।
2. `https://YOUR-WORKER-URL.workers.dev/generate` খুঁজুন।
3. সেটিকে আপনার Worker URL-এর শেষে `/generate` দিয়ে বদলান।
4. Save করুন।

## ৪) Frontend ফ্রি GitHub Pages-এ প্রকাশ
1. https://github.com/ এ একটি account খুলুন।
2. New repository তৈরি করুন (যেমন `ai-smart-hub`)।
3. `index.html` ফাইল repository-তে upload/commit করুন।
4. Repository → Settings → Pages → Deploy from a branch → `main` এবং `/ (root)` নির্বাচন করে Save করুন।
5. কিছুক্ষণ পর Pages-এর URL-এ Website চালু হবে।

## জরুরি নিরাপত্তা ও খরচ
- API key কখনো browser/frontend code-এ রাখবেন না। Worker Secret ব্যবহার করুন।
- এই starter-এ public endpoint আছে; production launch-এর আগে rate limit, abuse protection এবং usage cap যোগ করুন।
- Google Gemini API-এর free quota, model availability, rate limit ও pricing বদলাতে পারে। Google AI Studio-তে আপনার project-এর current limits দেখে নিন।
- Cloudflare/GitHub-এর free plans-এর শর্ত ও সীমা প্রযোজ্য।
- AdSense, affiliate links, premium checkout এখন placeholder। আয় চালু করতে privacy policy, terms, contact, payment provider, account/login, subscription enforcement এবং AdSense approval লাগবে।
- Premium/payment ফিচার চালু করার আগে backend-এ user authentication এবং payment verification যোগ করতে হবে।
