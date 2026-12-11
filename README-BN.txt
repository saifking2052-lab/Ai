GLORY AI BACKEND — বাংলা নির্দেশনা

ফাইল:
- server.js: Node.js Backend, OpenRouter-এ AI request পাঠায়।
- package.json: Node.js dependencies ও start command।
- .env.example: Environment Variable-এর নমুনা।
- public/index.html: GLORY AI-এর ওয়েব ইন্টারফেস।

GitHub:
1. এই ZIP Extract করো।
2. Repository-তে server.js, package.json, .env.example, README-BN.txt আপলোড করো।
3. public নামে একটি folder তৈরি করে তার ভেতরে index.html আপলোড করো।
4. আসল API Key কখনো GitHub-এ আপলোড করবে না।

Render:
1. Render-এ New > Web Service নির্বাচন করে GitHub repository connect করো।
2. Runtime: Node
3. Build Command: npm install
4. Start Command: npm start
5. Environment Variables:
   OPENROUTER_API_KEY = তোমার OpenRouter API Key
   OPENROUTER_MODEL = openai/gpt-4o-mini
6. Deploy করো।

Deploy হলে Render URL-এর শেষে /health যোগ করে পরীক্ষা করো।
উদাহরণ: https://your-service.onrender.com/health
সফল হলে {"ok":true,"service":"GLORY AI Backend"} দেখাবে।

HopWeb:
- public/index.html ফাইলটি HopWeb-এ ব্যবহার করো।
- অ্যাপে Backend URL হিসেবে Render-এর মূল URL বসাও; /health বা /api/chat যোগ করবে না।
- Test Connection চাপো, তারপর Chat করো।

নিরাপত্তা:
- API Key শুধু Render Environment Variables-এ রাখবে।
- .env.example-এ আসল Key বসাবে না।
- Password 0187 শুধু সাধারণ frontend gate; এটি নিরাপদ authentication নয়।
- OpenRouter account-এ balance/credits এবং নির্বাচিত model-এর access থাকতে হবে।
