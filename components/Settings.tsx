// Client component - зөвхөн browser дээр ажиллана
'use client'

import { useState } from 'react'

// Settings modal-ын props (props = component руу дамжуулах өгөгдөл)
interface SettingsProps {
  isOpen: boolean // Modal нээлттэй эсэх
  onClose: () => void // Хаах функц
  settings: ChatSettings // Одоогийн тохиргоо
  onSave: (settings: ChatSettings) => void // Хадгалах функц
}

// Тохиргооны бүтэц (temperature, model, system prompt, API key)
export interface ChatSettings {
  temperature: number // AI-н санамсаргүй байдал (0-2)
  model: string // Ашиглах AI загвар (gemini-2.0-flash-lite гэх мэт)
  systemPrompt: string // AI-н дүр төлөв (монгол хэл, мэргэжил)
  apiKey: string // Gemini API түлхүүр
}

export default function Settings({ isOpen, onClose, settings, onSave }: SettingsProps) {
  // Local state - хэрэглэгч өөрчлөлт хийх үед ашиглана
  const [localSettings, setLocalSettings] = useState<ChatSettings>(settings)

  // Modal хаалттай байвал юу ч харуулахгүй
  if (!isOpen) return null

  // Хадгалах товч дарвал ажиллана
  const handleSave = () => {
    onSave(localSettings) // Шинэ тохиргоог parent component руу илгээх
    onClose() // Modal хаах
  }

  // Сонгож болох AI загваруудын жагсаалт
  const models = [
    { id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash Lite (Үнэгүй, Хурдан)' },
    { id: 'gemini-2.0-flash-exp', name: 'Gemini 2.0 Flash (Туршилтын)' },
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro (Хамгийн сайн)' },
  ]

  return (
    // Modal backdrop - дэлгэцийн бүх хэсгийг бүдгэрүүлнэ
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {/* Modal content box */}
      <div className="bg-[#343541] rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header - Гарчиг ба хаах товч */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">⚙️ Тохиргоо</h2>
          <button
            onClick={onClose} // X товч дарвал хаана
            className="text-gray-400 hover:text-white transition-colors"
          >
            {/* X icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Settings Form - Бүх тохиргооны талбарууд */}
        <div className="space-y-6">
          {/* Temperature Slider - AI-н санамсаргүй байдал */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {/* Одоогийн утгыг харуулна */}
              🌡️ Temperature (Санамсаргүй байдал): {localSettings.temperature}
            </label>
            {/* Range slider - 0.0-аас 2.0 хүртэл */}
            <input
              type="range"
              min="0"
              max="2"
              step="0.1" // 0.1-ээр нэмэгдэнэ
              value={localSettings.temperature}
              onChange={(e) => setLocalSettings({ ...localSettings, temperature: parseFloat(e.target.value) })} // Slider шилжүүлэх бүрд шинэчилнэ
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            {/* Min/Max labels */}
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0.0 (Баттай)</span>
              <span>1.0 (Зохистой)</span>
              <span>2.0 (Санамсаргүй)</span>
            </div>
            {/* Temperature-аас хамааран тайлбар харагдана */}
            <p className="text-xs text-gray-400 mt-2">
              {localSettings.temperature < 0.3 && '🤖 Маш баттай, математикт тохиромжтой'}
              {localSettings.temperature >= 0.3 && localSettings.temperature < 0.8 && '💬 Харилцаанд тохиромжтой'}
              {localSettings.temperature >= 0.8 && localSettings.temperature < 1.5 && '🎨 Бүтээлч, зохиолд сайн'}
              {localSettings.temperature >= 1.5 && '🎲 Маш санамсаргүй, туршилтад'}
            </p>
          </div>

          {/* Model Dropdown - AI загвар сонгох */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              🤖 AI Модель
            </label>
            {/* Select dropdown */}
            <select
              value={localSettings.model}
              onChange={(e) => setLocalSettings({ ...localSettings, model: e.target.value })} // Загвар сонгох бүрд шинэчилнэ
              className="w-full bg-[#40414f] text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-gray-500 outline-none"
            >
              {/* Загваруудын жагсаалт */}
              {models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-2">
              💡 Flash Lite = Үнэгүй, хурдан | Pro = Илүү ухаалаг, удаан
            </p>
          </div>

          {/* System Prompt Textarea - AI-н дүр төлөв */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              📝 System Prompt (AI-н дүр)
            </label>
            {/* Олон мөртэй textarea */}
            <textarea
              value={localSettings.systemPrompt}
              onChange={(e) => setLocalSettings({ ...localSettings, systemPrompt: e.target.value })} // Текст өөрчлөгдөх бүрд шинэчилнэ
              rows={4} // 4 мөр харагдана
              className="w-full bg-[#40414f] text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-gray-500 outline-none resize-none"
              placeholder="Жишээ: Та монгол хэл дээр ярьдаг туслах юм..."
            />
            <p className="text-xs text-gray-400 mt-2">
              💡 AI-н зан төлөвийг тодорхойлно (монгол хэл, мэргэжил, хэв маяг)
            </p>
          </div>

          {/* API Key Input - Gemini түлхүүр */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              🔑 Gemini API Key
            </label>
            {/* Password type - харагдахгүй */}
            <input
              type="password"
              value={localSettings.apiKey}
              onChange={(e) => setLocalSettings({ ...localSettings, apiKey: e.target.value })} // API key өөрчлөгдөх бүрд шинэчилнэ
              className="w-full bg-[#40414f] text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-gray-500 outline-none font-mono text-sm"
              placeholder="AIza..."
            />
            {/* API түлхүүр авах холбоос */}
            <p className="text-xs text-gray-400 mt-2">
              💡 Google AI Studio-аас авна: 
              <a 
                href="https://aistudio.google.com/apikey" 
                target="_blank" // Шинэ tab дээр нээгдэнэ
                rel="noopener noreferrer" // Аюулгүй байдал
                className="text-blue-400 hover:text-blue-300 ml-1"
              >
                aistudio.google.com/apikey
              </a>
            </p>
          </div>
        </div>

        {/* Action Buttons - Хадгалах ба Болих товчнууд */}
        <div className="flex gap-3 mt-6">
          {/* Хадгалах товч - Ногоон */}
          <button
            onClick={handleSave} // Тохиргоо хадгалаад modal хаана
            className="flex-1 bg-[#19c37d] hover:bg-[#1a9f6a] text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            ✅ Хадгалах
          </button>
          {/* Болих товч - Саарал */}
          <button
            onClick={onClose} // Өөрчлөлт хадгалахгүйгээр хаана
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            ❌ Болих
          </button>
        </div>
      </div>
    </div>
  )
}
