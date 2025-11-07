# tuulgpt Клон

Next.js, React, TypeScript болон Google Gemini AI ашиглан хийсэн бүрэн ажиллагаатай tuulgpt клон.

## Онцлогууд

- 🎨 tuulgpt-тэй яг ижил UI дизайн
- 💬 Бодит цаг хугацаанд урсгалт хариулт
- 📚 Харилцан ярианы түүх удирдах
- 🎯 Олон харилцан яриа дэмждэг
- 💾 Тогтвортой харилцан яриа
- 🎭 AI хариултын Markdown рендэр
- 🔒 Screen recording болон screenshot хамгаалалт
- ⚠️ Recording detector анхааруулга систем

## Суулгалт

1. Хамаарлуудыг суулгах:

```bash
npm install
```

2. Үндсэн директорт `.env.local` файл үүсгэж, Gemini API түлхүүрээ нэмнэ:

```
GEMINI_API_KEY=таны_gemini_api_түлхүүр
```

3. Хөгжүүлэлтийн серверийг ажиллуулах:

```bash
npm run dev
```

4. Хөтөч дээрээ [http://localhost:3000](http://localhost:3000) хаягаар нээнэ.

## Төслийн бүтэц

```
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Gemini AI интеграци
│   ├── globals.css               # Ерөнхий стайлууд
│   ├── layout.tsx                # Үндсэн layout
│   └── page.tsx                  # Үндсэн хуудас
├── components/
│   ├── ChatInterface.tsx         # Чатын интерфэйс компонент
│   ├── InputArea.tsx             # Оролтын талбар илгээх товчтой
│   ├── MessageBubble.tsx         # Мессеж харуулах компонент
│   ├── Sidebar.tsx               # Харилцан яриануудын sidebar
│   ├── ScreenProtection.tsx      # Screen хамгаалалтын компонент
│   └── RecordingDetector.tsx     # Recording илрүүлэгч
└── package.json
```

## Технологиууд

- **Next.js 14** - App Router бүхий React фреймворк
- **TypeScript** - Төрөл хамгаалалт
- **Tailwind CSS** - Стайл
- **Google Gemini AI** - gemini-2.0-flash-lite загвар (чат дөхөмжлөлт)
- **React Markdown** - Markdown рендэр

## Хэрэглээ

1. Sidebar дээрх "New chat" товч дарж шинэ харилцан яриа эхлүүлэх
2. Оролтын талбарт өөрийн мессежээ бичих
3. Enter дарах эсвэл илгээх товч дарж мессеж илгээх
4. AI-н хариулт бодит цаг хугацаанд урсаж харагдана
5. Sidebar-аас олон харилцан яриагаа удирдах

## Аюулгүй байдал

Төсөл нь дараах хамгаалалтын функцүүдтэй:

- 🚫 Right-click, PrintScreen хориглолт
- 🚫 Screenshot shortcut-уудыг саатуулах
- 💧 Автомат watermark систем
- ⚠️ Screen recording илрүүлэлт
- 🔐 DevTools хориглолт

**Анхааруулга:** Энэ нь 100% хамгаалалт биш боловч ихэнх энгийн оролдлогуудыг саатуулна.

## Хөгжүүлэлтийн тушаалууд

```bash
npm run dev      # Хөгжүүлэлтийн сервер эхлүүлэх (localhost:3000)
npm run build    # Үйлдвэрлэлийн build үүсгэх
npm run start    # Үйлдвэрлэлийн build ажиллуулах
```

## Тэмдэглэл

- ⚠️ Энэ төсөл **OpenAI биш** Google Gemini AI ашигладаг
- 💡 Системийн заавар: AI нь зөвхөн HTML код үүсгэдэг (хүмүүний хэл дээр хариулахгүй)
- 📝 API route (`route.ts`) дахь тайлбарууд монгол хэл дээр бичигдсэн
- 🎯 Харилцан яриа санах ойд хадгалагддаг (хуудас шинэчлэхэд алга болно)

## Gemini API түлхүүр авах

1. [Google AI Studio](https://makersuite.google.com/app/apikey) руу орно
2. Google account-аараа нэвтэрнэ
3. "Create API Key" товч дарж шинэ түлхүүр үүсгэнэ
4. Түлхүүрийг хуулж `.env.local` файлд хийнэ

Таашаал авах болтугай! 🚀
