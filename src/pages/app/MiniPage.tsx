import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Smartphone, Upload, Copy, ExternalLink, QrCode, CheckCircle2 } from "lucide-react"

export default function MiniPage() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [displayName, setDisplayName] = useState("Jane Doe Real Estate")
  const [headline, setHeadline] = useState("Premium Real Estate in New York")
  const [copied, setCopied] = useState(false)

  const publicUrl = "ciarem.app/p/jane-doe"

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mini-page</h1>
        <p className="text-muted-foreground">Customize your public lead capture page.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your public identity and branding.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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

              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input 
                  id="displayName" 
                  value={displayName} 
                  onChange={(e) => setDisplayName(e.target.value)} 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="headline">Short Headline</Label>
                <Input 
                  id="headline" 
                  value={headline} 
                  onChange={(e) => setHeadline(e.target.value)} 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel of your page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Use a dark theme for your page</p>
                </div>
                <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribution</CardTitle>
              <CardDescription>Share your page to capture leads.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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
          </Card>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="sticky top-6">
            <div className="relative border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[700px] w-[350px] shadow-xl overflow-hidden">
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
                  <div className="mt-4 h-24 w-24 rounded-full bg-muted flex items-center justify-center border-2 border-primary/20 shadow-sm">
                    <span className="text-3xl font-semibold text-muted-foreground">JD</span>
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{displayName}</h2>
                    <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {headline}
                    </p>
                  </div>

                  <div className="flex gap-6 text-sm w-full justify-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">15</span>
                      <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Listings</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">4.9★</span>
                      <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Rating</span>
                    </div>
                  </div>

                  <Button className="w-full rounded-full h-14 text-lg shadow-md">
                    Chat with AI Agent
                  </Button>

                  <div className="w-full text-left space-y-4 mt-6">
                    <h3 className="font-semibold text-sm uppercase tracking-wider opacity-70">Featured Properties</h3>
                    
                    {/* Fake Property Card */}
                    <div className={`rounded-xl overflow-hidden border shadow-sm ${isDarkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
                      <div className="h-40 bg-muted relative">
                        <div className="absolute top-3 right-3 bg-black/60 text-white text-sm font-medium px-3 py-1 rounded-md backdrop-blur-sm">
                          $850,000
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="font-semibold text-base truncate">456 Park Ave, NY</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>4 beds • 3 baths • 2100 sqft</p>
                      </div>
                    </div>

                    {/* Fake Property Card */}
                    <div className={`rounded-xl overflow-hidden border shadow-sm ${isDarkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
                      <div className="h-40 bg-muted relative">
                        <div className="absolute top-3 right-3 bg-black/60 text-white text-sm font-medium px-3 py-1 rounded-md backdrop-blur-sm">
                          $450,000
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="font-semibold text-base truncate">123 Main St, NY</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>3 beds • 2 baths • 1200 sqft</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted-foreground flex items-center gap-2 whitespace-nowrap">
              <Smartphone className="h-4 w-4" />
              Live Preview
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
