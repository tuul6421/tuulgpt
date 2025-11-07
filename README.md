# 🤖 ChatGPT Clone - Gemini AI

Next.js, React, TypeScript болон Google Gemini AI ашигласан бүрэн ажиллагаатай ChatGPT клон.

## ✨ Онцлог шинж чанарууд

- 🎨 ChatGPT UI дизайн
- 💬 Real-time streaming хариулт
- 📚 Харилцааны түүх
- 🎯 Олон харилцаа удирдах
- 💾 Харилцаа хадгалах
- 🎭 Markdown дэмжлэг
- ⚙️ **Тохиргооны цонх** - Temperature, Model, System Prompt, API Key
- 🌡️ **Temperature удирдлага** - AI-н бүтээлч байдал (0.0 - 2.0)
- 🤖 **Олон AI загвар** - Gemini 2.0 Flash Lite, Pro гэх мэт
- 📝 **System Prompt** - AI-н дүр төлөв тодорхойлох
- � **Хэрэглэгчийн API түлхүүр** - Өөрийн Gemini түлхүүр ашиглах
- 📊 **Token тоолуур** - Мессеж бүрийн token хэрэглээ харах
- 🇲🇳 **Монгол хэл** - AI монгол хэлээр хариулна

---

## 🧠 AI Яаж Ажилладаг Вэ?

### 1. **Текст → Тоонууд (Tokenization + Embedding)**

Таны бичсэн текст эхлээд **token** болон **тоон вектор** болж хувирна:

```
Таны бичсэн: "Сайн байна уу?"
       ↓
Tokenization: ["Сайн", " ", "байна", " ", "уу", "?"] = 6 tokens
       ↓
Embedding: Үг бүр → тоон вектор
"Сайн"   → [0.234, -0.876, 0.445, ..., 0.123]  (2048 тоо)
"байна"  → [0.891, 0.234, -0.567, ..., 0.789]
```

**Яагаад вэ?**

- Компьютер зөвхөн тоо ойлгодог
- Embeddings = үгийн утга санааг агуулсан тоонууд
- Ойролцоо утгатай үгс → ойролцоо вектор

### 2. **Transformer Neural Network**

Gemini AI нь **Transformer** архитектур ашигладаг:

```
Input Embeddings (тоон вектор)
    ↓
┌─────────────────────────────────┐
│  Self-Attention Layer 1         │  ← Үгүүдийн хоорондын холбоо
├─────────────────────────────────┤
│  Feed Forward Layer 1           │  ← Дүн шинжилгээ
├─────────────────────────────────┤
│  Self-Attention Layer 2         │
├─────────────────────────────────┤
│  ... (50+ давхар)               │
├─────────────────────────────────┤
│  Output Layer                   │
└─────────────────────────────────┘
    ↓
Next Token Prediction (дараагийн үг таамаглах)
```

#### 🔍 Self-Attention механизм:

Үгүүд хоорондоо "анхаарал" төвлөрүүлнэ:

```
Өгүүлбэр: "Би өвчтэй. Эмч рүү явна."

Attention анализ:
"явна" ← холбоотой → "Эмч" (0.9)    ⭐ хамгийн чухал
"явна" ← холбоотой → "өвчтэй" (0.6)
"явна" ← холбоотой → "Би" (0.3)

→ AI ойлгосон: "Өвчтэй хүн эмч рүү явна"
```

### 3. **Хариулт Үүсгэх (Autoregressive Generation)**

AI үг дараалан, магадлалын дагуу үүсгэнэ:

```
Input: "Сайн байна уу?"
  ↓
Step 1: Next token prediction
  Possible: ["Сайн"(90%), "Тэнгэр"(5%), "За"(3%), ...]
  Choose: "Сайн" ✓

Step 2: "Сайн байна уу? Сайн"
  Possible: ["байна"(85%), "биз"(10%), ...]
  Choose: "байна" ✓

Step 3: "Сайн байна уу? Сайн байна"
  Possible: ["!"(70%), "."(20%), ...]
  Choose: "!" ✓

Step 4-N: Үргэлжилнэ...

Final: "Сайн байна! Танд туслах юу байна вэ?"
```

### 4. **Temperature - Санамсаргүй Байдал**

```typescript
temperature: 0.7; // config/settings.ts дээр тохируулна
```

**Temperature = AI-н бүтээлч байдал:**

```
Temperature = 0.0 (Баттай):
"2+2 = ?" → "4" (100% давтагдана)

Temperature = 0.7 (Зохистой):
"Сайн уу?" → "Сайн байна!" (70%)
           → "Сайхан байна уу!" (25%)
           → "Тэнгэр цэлмэг" (5%)

Temperature = 2.0 (Хэт санамсаргүй):
"Сайн уу?" → "Банан ногоон!" (утгагүй)
```

### 5. **Streaming Response**

AI хариултыг **үг үсгээр** илгээнэ:

```
Google Gemini
    ↓ chunk 1: "Сайн "
Backend → Frontend
    ↓ UI шинэчлэгдэнэ ⚡

    ↓ chunk 2: "байна"
Backend → Frontend
    ↓ UI шинэчлэгдэнэ ⚡

    ↓ chunk 3: "!"
Backend → Frontend
    ↓ UI шинэчлэгдэнэ ⚡

    ... (үргэлжилнэ)
```

### 6. **Token тооцоолох**

```
Таны асуулт: "AI гэж юу вэ?"           = 11 tokens (INPUT)
Контекст (түүх):                        = 100 tokens
AI хариулт: "AI нь хиймэл оюун юм..."  = 156 tokens (OUTPUT)
                                        ─────────────
Нийт:                                   = 267 tokens

💰 Төлбөр: token-оор тооцогдоно (Gemini Flash Lite үнэгүй!)
```

### 7. **Бүтэн Процесс**

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Та бичнэ: "AI гэж юу вэ?"                                │
└────────────────┬────────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Frontend (React): InputArea → handleSend()              │
│    - Enter дарсан                                           │
│    - fetch('/api/chat') POST request                        │
└────────────────┬────────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Backend (Next.js API): app/api/chat/route.ts           │
│    - Мессеж хүлээж авна                                     │
│    - Settings авна (temperature, model, systemPrompt)       │
│    - Gemini AI руу хүсэлт илгээнэ                          │
└────────────────┬────────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Google Gemini AI (California, USA)                      │
│    Step 1: Tokenization                                     │
│      "AI гэж юу вэ?" → [token1, token2, ...]               │
│    Step 2: Embeddings                                       │
│      tokens → [vectors of numbers]                          │
│    Step 3: Transformer (50+ layers)                         │
│      - Self-attention                                        │
│      - Pattern recognition                                   │
│      - Semantic understanding                                │
│    Step 4: Generation                                        │
│      "AI" → "нь" → "хиймэл" → "оюун" → ...                 │
│    Step 5: Token counting                                    │
│      input: 111, output: 156, total: 267                    │
└────────────────┬────────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Backend → Frontend (Streaming)                          │
│    chunk 1: "AI "        → UI шинэчилнэ                    │
│    chunk 2: "нь "        → UI шинэчилнэ                    │
│    chunk 3: "хиймэл "    → UI шинэчилнэ                    │
│    ...                                                      │
│    token info: {111, 156, 267} → UI харагдана              │
└────────────────┬────────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. UI дээр хариулт бүрэн гарч ирнэ                         │
│    "AI нь хиймэл оюун юм. Компьютер ашиглан..."            │
│    📊 Оролт: 111 | Гаралт: 156 | Нийт: 267                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Суулгах ба ажиллуулах

### 1. Dependencies суулгах:

```bash
npm install
```

### 2. API түлхүүр тохируулах:

Үндсэн folder дотор `.env.local` файл үүсгэ:

```bash
GEMINI_API_KEY=таны_api_түлхүүр
```

**API түлхүүр авах:** [Google AI Studio](https://aistudio.google.com/apikey)

### 3. Хөгжүүлэлтийн сервер ажиллуулах:

```bash
npm run dev
```

### 4. Browser дээр нээх:

[http://localhost:3000](http://localhost:3000)

### 5. ⚙️ Тохиргоо хийх:

Sidebar-ын доод хэсэгт **"⚙️ Тохиргоо"** товч дарж:

- **Temperature** (0.0 - 2.0): AI-н бүтээлч байдал
- **Model**: Gemini загвар сонгох
- **System Prompt**: AI-н дүр төлөв
- **API Key**: Өөрийн түлхүүр

---

## 📂 Төслийн бүтэц

```
chatgpt-clone/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Backend API - Gemini AI холболт
│   ├── globals.css               # Глобал стайл
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Үндсэн хуудас (харилцаа удирдах)
│
├── components/
│   ├── ChatInterface.tsx         # Чат интерфэйс (мессеж харуулах)
│   ├── InputArea.tsx             # Input талбар (мессеж бичих)
│   ├── MessageBubble.tsx         # Нэг мессеж харуулах (token-тай)
│   ├── Sidebar.tsx               # Хажуугийн самбар (харилцаа жагсаалт)
│   └── Settings.tsx              # Тохиргооны modal
│
├── config/
│   └── settings.ts               # Developer тохиргоо (нэг газарт)
│
├── .env.local                    # API түлхүүр (Git-д орохгүй!)
├── package.json                  # Dependencies
└── README.md                     # Энэ файл
```

---

## 🛠️ Технологи

| Технологи            | Зориулалт                  | Хувилбар       |
| -------------------- | -------------------------- | -------------- |
| **Next.js 14**       | Full-stack React фреймворк | 14.2.33        |
| **TypeScript**       | Type safety                | 5.3.3          |
| **Tailwind CSS**     | UI styling                 | 3.4.0          |
| **Google Gemini AI** | AI Model (үнэгүй!)         | 2.0 Flash Lite |
| **React Markdown**   | Markdown rendering         | 9.0.1          |

---

## 💡 Хэрхэн ашиглах

1. **Шинэ чат** - Sidebar дээр "New chat" дарна
2. **Мессеж бичих** - Доод талын input дээр бичнэ
3. **Илгээх** - Enter эсвэл илгээх товч дарна
4. **AI хариулт** - Үг үсгээр streaming хариулт ирнэ
5. **Token харах** - Хариулт бүрийн доор token статистик
6. **Тохиргоо** - ⚙️ товч дарж temperature, model өөрчлөх
7. **Олон харилцаа** - Sidebar-аас сонгож солих

---

## 🔬 AI-н Parameters

### Temperature:

```typescript
0.0  →  Баттай (математик, код)
0.7  →  Харилцаа (default) ⭐
1.0  →  Бүтээлч (зохиол, санаа)
2.0  →  Хэт санамсаргүй (туршилт)
```

### Models:

```typescript
gemini-2.0-flash-lite     →  Үнэгүй, хурдан ⚡ (default)
gemini-2.0-flash-exp      →  Туршилтын
gemini-1.5-flash          →  Стандарт
gemini-1.5-pro            →  Хамгийн сайн 🏆
```

---

## 📊 AI Загваруудын харьцуулалт

| Загвар                | Parameters | Хурд   | Чанар      | Төлбөр    |
| --------------------- | ---------- | ------ | ---------- | --------- |
| Gemini 2.0 Flash Lite | ~15B       | ⚡⚡⚡ | ⭐⭐⭐     | Үнэгүй ✅ |
| Gemini 1.5 Flash      | ~50B       | ⚡⚡   | ⭐⭐⭐⭐   | $0.075/1M |
| Gemini 1.5 Pro        | ~200B      | ⚡     | ⭐⭐⭐⭐⭐ | $1.25/1M  |
| GPT-4 Turbo           | ~1.7T      | ⚡     | ⭐⭐⭐⭐⭐ | $10/1M    |

**Parameters = AI-н "тархины холболт" (их = илүү ухаалаг)**

---

## 🎯 Developer тохиргоо

`config/settings.ts` файлд бүх тохиргоог нэг газарт өөрчилнө:

```typescript
export const AI_SETTINGS = {
  temperature: 0.7, // AI-н бүтээлч байдал
  model: "gemini-2.0-flash-lite", // Загвар
  systemPrompt: "Та монгол хэл дээр...", // AI-н дүр
  useMongolianPrompt: true, // Монгол заавар нэмэх эсэх
  showTokens: true, // Token харуулах эсэх
  ui: {
    appName: "Gemini AI",
    welcomeMessage: "Шинэ чат эхлэх",
  },
};
```

---

## � Аюулгүй байдал

- ✅ API түлхүүр `.env.local` дотор (Git-д орохгүй)
- ✅ Environment variables зөвхөн server дээр
- ✅ Password input type (API key харагдахгүй)
- ✅ `.gitignore` дотор нууц файлууд

---

## 📚 Нэмэлт мэдээлэл

### Token гэж юу вэ?

```
"Сайн байна уу?" = 6 tokens
"Hello world" = 2 tokens

Token = текстийг AI-н ойлгодог хэсэгт хуваах
Төлбөр = token-оор тооцогдоно
```

### Streaming яагаад чухал вэ?

```
Streaming байхгүй:  ⏳⏳⏳⏳⏳ → "Сайн байна! Танд туслах..."
Streaming:          "Сайн " → "байна" → "!" → "Танд" → ...
                    ⚡ Хурдан мэдрэмж
```

### Context Window гэж юу вэ?

```
Context = AI-н санах ой
Gemini 2.0 Flash = 1 million tokens
→ Маш урт харилцаа санана
→ Бүх түүх дамжуулна
```

---

## 🎉 Баярлалаа

Энэ төсөл Next.js, React, TypeScript болон Google Gemini AI ашигласан.

**Хөгжүүлсэн:** ChatGPT Clone Project  
**Технологи:** Next.js 14 + Gemini AI  
**License:** MIT

---

## 📞 Холбоо барих

- GitHub: [Hellobraincode-lesson/13.2-GPT-AI](https://github.com/Hellobraincode-lesson/13.2-GPT-AI)
- Google AI Studio: [aistudio.google.com](https://aistudio.google.com)

**Амжилт хүсье! 🚀🤖**

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory and add your OpenAI API key:

```
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # OpenAI API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── ChatInterface.tsx         # Chat interface component
│   ├── InputArea.tsx             # Input area with send button
│   ├── MessageBubble.tsx         # Message display component
│   └── Sidebar.tsx               # Sidebar with conversations
└── package.json
```

## Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI API** - GPT-3.5-turbo for chat completions
- **React Markdown** - Markdown rendering

## Usage

1. Click "New chat" in the sidebar to start a new conversation
2. Type your message in the input area
3. Press Enter or click the send button to send your message
4. The AI response will stream in real-time
5. Manage multiple conversations from the sidebar

Enjoy your ChatGPT clone!
