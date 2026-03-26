import React, { useState, useRef, useEffect } from "react"
import { useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, MapPin, BedDouble, Bath, Maximize, X, MessageSquare } from "lucide-react"

const mockProperties = [
  { id: 1, address: "456 Park Ave, NY", price: "$850,000", beds: 4, baths: 3, sqft: 2100, image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
  { id: 2, address: "123 Main St, NY", price: "$450,000", beds: 3, baths: 2, sqft: 1200, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
  { id: 3, address: "789 Broadway, NY", price: "$320,000", beds: 2, baths: 1, sqft: 850, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
]

export default function PublicMiniPage() {
  const { agentId } = useParams()
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi there! I'm the virtual assistant for Jane Doe Real Estate. How can I help you today?" }
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMsg = inputValue.trim()
    setMessages(prev => [...prev, { role: "user", content: userMsg }])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      let aiResponse = "I can certainly help with that. Are you looking to buy or rent?"
      
      if (userMsg.toLowerCase().includes("park ave")) {
        aiResponse = "The property at 456 Park Ave is a beautiful 4-bed, 3-bath home. It's currently available for $850,000. Would you like to schedule a visit?"
      } else if (userMsg.toLowerCase().includes("visit") || userMsg.toLowerCase().includes("schedule")) {
        aiResponse = "Great! I have openings this Thursday at 3:30 PM or Friday at 10:00 AM. Which works better for you?"
      } else if (userMsg.toLowerCase().includes("thursday")) {
        aiResponse = "Perfect. I've scheduled your visit for Thursday at 3:30 PM. Jane will meet you there. Please bring a valid ID. See you soon!"
      }

      setMessages(prev => [...prev, { role: "assistant", content: aiResponse }])
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        
        {/* Header / Profile */}
        <div className="px-6 pt-12 pb-6 flex flex-col items-center text-center">
          <div className="h-24 w-24 rounded-full bg-zinc-100 flex items-center justify-center border-2 border-zinc-200 shadow-sm mb-4">
            <span className="text-3xl font-semibold text-zinc-500">JD</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Jane Doe Real Estate</h1>
          <p className="text-zinc-500 mt-1">Premium Real Estate in New York</p>
          
          <div className="flex gap-8 mt-6">
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl text-zinc-900">15</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Listings</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-xl text-zinc-900">4.9★</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Rating</span>
            </div>
          </div>

          <Button 
            className="w-full rounded-full h-14 text-lg shadow-lg mt-8 bg-zinc-900 hover:bg-zinc-800"
            onClick={() => setIsChatOpen(true)}
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            Chat with AI Agent
          </Button>
        </div>

        {/* Properties List */}
        <div className="flex-1 px-6 pb-24 bg-zinc-50 pt-6 rounded-t-3xl border-t border-zinc-100">
          <h2 className="font-semibold text-sm uppercase tracking-wider text-zinc-500 mb-4">Featured Properties</h2>
          
          <div className="space-y-6">
            {mockProperties.map(prop => (
              <div key={prop.id} className="bg-white rounded-2xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => setIsChatOpen(true)}>
                <div className="h-48 relative">
                  <img src={prop.image} alt={prop.address} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-zinc-900/80 text-white text-sm font-semibold px-3 py-1.5 rounded-lg backdrop-blur-md">
                    {prop.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-zinc-900 flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
                    {prop.address}
                  </h3>
                  <div className="flex items-center gap-4 mt-3 text-sm text-zinc-600">
                    <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {prop.beds}</span>
                    <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {prop.baths}</span>
                    <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> {prop.sqft} sqft</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Overlay */}
        {isChatOpen && (
          <div className="absolute inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom-full duration-300">
            <div className="flex items-center justify-between p-4 border-b bg-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center border">
                  <span className="text-sm font-semibold text-zinc-500">AI</span>
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 leading-none">Jane's Assistant</h3>
                  <p className="text-xs text-green-600 mt-1 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-600 inline-block animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)} className="rounded-full">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div 
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50"
              ref={scrollRef}
            >
              <div className="text-center text-xs text-zinc-400 my-4">Today</div>
              
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[10px] font-medium text-zinc-400 px-2 uppercase tracking-wider">
                    {msg.role === 'user' ? 'You' : 'Assistant'}
                  </span>
                  <div className={`px-4 py-2.5 rounded-2xl max-w-[85%] text-[15px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-zinc-900 text-white rounded-tr-sm' 
                      : 'bg-white border border-zinc-200 text-zinc-800 rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex flex-col gap-1 items-start">
                  <span className="text-[10px] font-medium text-zinc-400 px-2 uppercase tracking-wider">Assistant</span>
                  <div className="px-4 py-3 rounded-2xl bg-white border border-zinc-200 rounded-tl-sm shadow-sm flex gap-1.5 items-center h-11">
                    <span className="h-1.5 w-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="h-1.5 w-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="h-1.5 w-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t">
              <form onSubmit={handleSendMessage} className="flex gap-2 relative">
                <Input 
                  placeholder="Ask about a property or schedule a visit..." 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="rounded-full pr-12 h-12 bg-zinc-50 border-zinc-200 focus-visible:ring-zinc-900"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="absolute right-1 top-1 h-10 w-10 rounded-full bg-zinc-900 hover:bg-zinc-800"
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
