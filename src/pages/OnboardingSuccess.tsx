import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import confetti from "canvas-confetti"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Copy, ExternalLink, Smartphone, Upload, QrCode } from "lucide-react"

export default function OnboardingSuccess() {
  const navigate = useNavigate()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [displayName, setDisplayName] = useState("Jane Doe Real Estate")
  const [copied, setCopied] = useState(false)

  const publicUrl = "ciarem.app/p/jane-doe"

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4 md:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Side: Success Message & Settings */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <div className="inline-flex items-center justify-center rounded-full bg-green-100 p-3 mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter">Your AI mini-page is ready!</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Share this link in your bio or ads. Your AI agent will qualify leads and schedule visits 24/7.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mini-page Settings</CardTitle>
              <CardDescription>Customize how your page looks to visitors.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input 
                  id="displayName" 
                  value={displayName} 
                  onChange={(e) => setDisplayName(e.target.value)} 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Use a dark theme for your page</p>
                </div>
                <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
              </div>

              <div className="space-y-2">
                <Label>Logo / Avatar</Label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center border">
                    <span className="text-xl font-semibold text-muted-foreground">JD</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Image
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Your Public Link</Label>
                <div className="flex gap-2">
                  <Input readOnly value={publicUrl} className="bg-muted/50 font-mono text-sm" />
                  <Button variant="secondary" onClick={handleCopy}>
                    {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="icon">
                    <QrCode className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={() => navigate("/app/dashboard")}>
                Go to Dashboard
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Right Side: Interactive Mobile Preview */}
        <div className="flex items-center justify-center">
          <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl overflow-hidden">
            <div className={`w-full h-full overflow-y-auto ${isDarkMode ? 'bg-zinc-950 text-zinc-50' : 'bg-white text-zinc-950'}`}>
              
              {/* Fake Mobile Status Bar */}
              <div className="h-6 w-full flex justify-between items-center px-4 text-[10px] opacity-70 pt-1">
                <span>9:41</span>
                <div className="flex gap-1">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Mini-page Content */}
              <div className="p-5 flex flex-col items-center text-center space-y-6">
                <div className="mt-4 h-20 w-20 rounded-full bg-muted flex items-center justify-center border-2 border-primary/20 shadow-sm">
                  <span className="text-2xl font-semibold text-muted-foreground">JD</span>
                </div>
                
                <div>
                  <h2 className="text-xl font-bold tracking-tight">{displayName}</h2>
                  <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Premium Real Estate in New York
                  </p>
                </div>

                <div className="flex gap-4 text-sm w-full justify-center">
                  <div className="flex flex-col items-center">
                    <span className="font-bold">15</span>
                    <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Listings</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold">4.9★</span>
                    <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Rating</span>
                  </div>
                </div>

                <Button className="w-full rounded-full h-12 text-base shadow-md" onClick={() => navigate(`/p/jane-doe`)}>
                  Chat with AI Agent
                </Button>

                <div className="w-full text-left space-y-3 mt-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wider opacity-70">Featured Properties</h3>
                  
                  {/* Fake Property Card */}
                  <div className={`rounded-xl overflow-hidden border ${isDarkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
                    <div className="h-32 bg-muted relative">
                      <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
                        $850,000
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="font-medium text-sm truncate">456 Park Ave, NY</p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>4 beds • 3 baths • 2100 sqft</p>
                    </div>
                  </div>

                  {/* Fake Property Card */}
                  <div className={`rounded-xl overflow-hidden border ${isDarkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
                    <div className="h-32 bg-muted relative">
                      <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
                        $450,000
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="font-medium text-sm truncate">123 Main St, NY</p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>3 beds • 2 baths • 1200 sqft</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className="absolute mt-[620px] text-sm text-muted-foreground flex items-center gap-2">
            <Smartphone className="h-4 w-4" />
            Interactive Preview
          </div>
        </div>

      </div>
    </div>
  )
}
