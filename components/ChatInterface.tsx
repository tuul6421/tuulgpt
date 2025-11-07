'use client'

import { useState, useRef, useEffect } from 'react'
import { Conversation, Message } from '@/app/page'
import { ChatSettings } from '@/components/Settings'
import MessageBubble from './MessageBubble'
import InputArea from './InputArea'

interface ChatInterfaceProps {
  conversation: Conversation
  onUpdate: (messages: Message[]) => void
  settings: ChatSettings
}

export default function ChatInterface({
  conversation,
  onUpdate,
  settings
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(conversation.messages)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages(conversation.messages)
  }, [conversation])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim()
    }

    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages.map(m => ({
            role: m.role,
            content: m.content
          })),
          settings: {
            temperature: settings.temperature,
            model: settings.model,
            systemPrompt: settings.systemPrompt,
            apiKey: settings.apiKey
          }
        }),
      })

      if (!response.body) {
        throw new Error('No response body')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: ''
      }
      
      let tokenUsage = {
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0
      }

      let done = false
      while (!done) {
        const { value, done: doneReading } = await reader.read()
        done = doneReading
        
        if (value) {
          const chunk = decoder.decode(value)
          const lines = chunk.split('\n').filter(line => line.trim() !== '')
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') {
                done = true
                break
              }
              try {
                const parsed = JSON.parse(data)
                
                // Check for token usage
                if (parsed.usage) {
                  tokenUsage = parsed.usage
                }
                
                if (parsed.choices?.[0]?.delta?.content) {
                  assistantMessage.content += parsed.choices[0].delta.content
                  setMessages([...newMessages, assistantMessage])
                }
              } catch (e) {
                // Ignore parse errors
              }
            }
          }
        }
      }

      // Add token usage to the assistant message
      assistantMessage.tokens = tokenUsage
      const finalMessages = [...newMessages, assistantMessage]
      setMessages(finalMessages)
      onUpdate(finalMessages)
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Уучлаарай, алдаа гарлаа. Дахин оролдоно уу.'
      }
      const finalMessages = [...newMessages, errorMessage]
      setMessages(finalMessages)
      onUpdate(finalMessages)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-2xl">
              <h1 className="text-4xl font-bold mb-4">ChatGPT</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="p-4 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  <div className="font-semibold mb-2">💡 Жишээ</div>
                  <div className="text-sm text-gray-400">
                    "Квант тооцооллыг энгийн хэллэгээр тайлбарлана уу"
                  </div>
                </div>
                <div className="p-4 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  <div className="font-semibold mb-2">🎯 Чадвар</div>
                  <div className="text-sm text-gray-400">
                    Хэрэглэгчийн өмнө хэлсэн үгийг санадаг
                  </div>
                </div>
                <div className="p-4 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  <div className="font-semibold mb-2">⚡ Хязгаарлалт</div>
                  <div className="text-sm text-gray-400">
                    Заримдаа буруу мэдээлэл өгч болно
                  </div>
                </div>
                <div className="p-4 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  <div className="font-semibold mb-2">🔧 Шинэчлэлт</div>
                  <div className="text-sm text-gray-400">
                    2024 оны 4 сар хүртэлх өгөгдлөөр сургасан
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto mt-8">
            {messages.map((message, index) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 p-4">
                <div className="w-8 h-8 rounded-full bg-[#19c37d] flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Z" fill="white"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex gap-1 pt-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      <InputArea onSend={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}

