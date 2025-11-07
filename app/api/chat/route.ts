import { NextRequest } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

// API түлхүүрийг .env.local файлаас уншиж байна
// Файлын байршил: d:\chatgpt\.env.local
// Агуулга: GEMINI_API_KEY=таны_api_түлхүүр
const apiKey = process.env.GEMINI_API_KEY || ''

console.log('🔑 Gemini API Key (.env.local-аас):', !!apiKey)
console.log('🔑 API Key length:', apiKey.length)

if (!apiKey) {
  console.error('❌ АЛДАА: GEMINI_API_KEY олдсонгүй!')
  console.error('💡 .env.local файлд GEMINI_API_KEY= нэмнэ үү')
}

const genAI = new GoogleGenerativeAI(apiKey)

console.log('✅ Gemini client (.env.local-ын түлхүүрээр) initialized')

export async function POST(req: NextRequest) {
  try {
    console.log('📨 Received POST request to /api/chat')
    const { messages, settings } = await req.json()
    console.log('💬 Messages received:', messages.length, 'messages')
    
    // Use settings from request or fallback to env
    const userApiKey = settings?.apiKey || apiKey
    const userTemperature = settings?.temperature ?? 0.7
    const userModel = settings?.model || 'gemini-2.0-flash-lite'
    const userSystemPrompt = settings?.systemPrompt || 'Та монгол хэл дээр ярьдаг хиймэл оюун юм. Бүх хариултаа зөвхөн монгол хэлээр өгнө.'
    
    console.log('⚙️ Settings:', { 
      temperature: userTemperature, 
      model: userModel,
      hasApiKey: !!userApiKey 
    })

    // Initialize Gemini with user's API key
    const userGenAI = new GoogleGenerativeAI(userApiKey)

    // Convert OpenAI format to Gemini format
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }))
    
    // Add Mongolian language instruction to the user's message
    const lastMessage = messages[messages.length - 1].content
    const mongolianPrompt = `Та зөвхөн монгол хэлээр хариулна уу. Хэрэв асуулт өөр хэл дээр байсан ч хариултаа монгол хэлээр өгнө үү.\n\nАсуулт: ${lastMessage}`

    console.log('🚀 Creating Gemini stream...')
    const model = userGenAI.getGenerativeModel({ 
      model: userModel,
      generationConfig: {
        temperature: userTemperature,
      },
      systemInstruction: {
        role: 'user',
        parts: [{ text: userSystemPrompt }]
      }
    })
    
    const chat = model.startChat({ 
      history
    })
    
    const result = await chat.sendMessageStream(mongolianPrompt)
    console.log('✅ Gemini stream created successfully')

    const encoder = new TextEncoder()
    let totalTokens = 0
    let inputTokens = 0
    let outputTokens = 0

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          console.log('📡 Starting to stream response...')
          for await (const chunk of result.stream) {
            const text = chunk.text()
            
            // Get token usage if available
            if (chunk.usageMetadata) {
              inputTokens = chunk.usageMetadata.promptTokenCount || 0
              outputTokens = chunk.usageMetadata.candidatesTokenCount || 0
              totalTokens = chunk.usageMetadata.totalTokenCount || 0
            }
            
            const data = `data: ${JSON.stringify({ 
              choices: [{ 
                delta: { content: text } 
              }] 
            })}\n\n`
            controller.enqueue(encoder.encode(data))
          }
          
          // Send token usage at the end
          const tokenData = `data: ${JSON.stringify({ 
            usage: {
              prompt_tokens: inputTokens,
              completion_tokens: outputTokens,
              total_tokens: totalTokens
            }
          })}\n\n`
          controller.enqueue(encoder.encode(tokenData))
          
          console.log('✅ Stream completed successfully')
          console.log(`📊 Tokens used - Input: ${inputTokens}, Output: ${outputTokens}, Total: ${totalTokens}`)
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        } catch (error) {
          console.error('❌ Stream error:', error)
          controller.error(error)
        }
      },
    })

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error: any) {
    console.error('❌ API Error:', error)
    console.error('❌ Error message:', error.message)
    console.error('❌ Error stack:', error.stack)
    return new Response(
      JSON.stringify({ error: error.message || 'An error occurred' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}

