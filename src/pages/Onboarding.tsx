import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Upload, Link as LinkIcon, CheckCircle2, Calendar, MessageSquare, FileText, Smartphone, ArrowRight } from "lucide-react"

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  // Step 1 state
  const [importMethod, setImportMethod] = useState("url")
  const [url, setUrl] = useState("")
  const [isImporting, setIsImporting] = useState(false)
  const [importedProperties, setImportedProperties] = useState<any[]>([])

  // Step 2 state
  const [phone, setPhone] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState("")

  // Step 3 state
  const [personality, setPersonality] = useState("balanced")
  const [docs, setDocs] = useState("")
  const [negativePrompt, setNegativePrompt] = useState("")

  // Step 4 state
  const [calendarConnected, setCalendarConnected] = useState(false)

  const totalSteps = 4

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      setIsLoading(true)
      setTimeout(() => {
        navigate("/onboarding/success")
      }, 2000)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const generateProperties = (withImages: boolean) => {
    const streets = ['Main St', 'Park Ave', 'Broadway', '5th Ave', 'Oak Ln', 'Maple Dr', 'Cedar Ct', 'Pine St', 'Elm Ave', 'Washington Blvd']
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i + 1,
      address: `${100 + i * 15} ${streets[i % streets.length]}, NY`,
      price: `$${(300 + i * 50)},000`,
      beds: 2 + (i % 4),
      baths: 1 + (i % 3),
      sqft: 800 + (i * 150),
      image: withImages ? `https://picsum.photos/seed/house${i + 10}/100/100` : undefined
    }))
  }

  const simulateImport = (method: "url" | "csv") => {
    setIsImporting(true)
    setTimeout(() => {
      setImportedProperties(generateProperties(method === "url"))
      setIsImporting(false)
    }, 2500)
  }

  const simulateSendOtp = () => {
    setIsLoading(true)
    setTimeout(() => {
      setOtpSent(true)
      setIsLoading(false)
    }, 1000)
  }

  const simulateVerifyOtp = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      handleNext()
    }, 1000)
  }

  const simulateConnectCalendar = () => {
    setIsLoading(true)
    setTimeout(() => {
      setCalendarConnected(true)
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-muted/30 py-12 px-4 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tighter">Ciarem</h1>
        <p className="text-muted-foreground mt-2">Let's set up your AI agent</p>
      </div>

      <div className="w-full max-w-2xl mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Step {step} of {totalSteps}</span>
          <span className="text-sm font-medium text-muted-foreground">{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <Progress value={(step / totalSteps) * 100} className="h-2" />
      </div>

      <Card className="w-full max-w-2xl">
        {step === 1 && (
          <>
            <CardHeader>
              <CardTitle>Import your properties</CardTitle>
              <CardDescription>
                We'll extract your listings to feed your AI agent's knowledge base.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!importedProperties.length ? (
                <Tabs value={importMethod} onValueChange={setImportMethod} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="url">Website URL</TabsTrigger>
                    <TabsTrigger value="csv">Upload CSV</TabsTrigger>
                  </TabsList>
                  <TabsContent value="url" className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="url">Website URL</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="url" 
                          placeholder="https://your-agency.com/listings" 
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                        />
                        <Button onClick={() => simulateImport("url")} disabled={!url || isImporting}>
                          {isImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LinkIcon className="h-4 w-4 mr-2" />}
                          {isImporting ? "Scanning..." : "Import"}
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        We'll scan this URL to find property listings.
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="csv" className="space-y-4 pt-4">
                    <div className="border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center text-center">
                      <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-1">Upload your listings</h3>
                      <p className="text-sm text-muted-foreground mb-4">Drag and drop your CSV file here, or click to browse</p>
                      <Button variant="outline" onClick={() => simulateImport("csv")} disabled={isImporting}>
                        {isImporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Select File"}
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center text-green-600 mb-4">
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    <span className="font-medium">Successfully extracted {importedProperties.length} properties</span>
                  </div>
                  <div className="grid gap-3">
                    {importedProperties.slice(0, 3).map((prop) => (
                      <div key={prop.id} className="flex items-center gap-3 p-3 border rounded-md">
                        {prop.image && (
                          <img 
                            src={prop.image} 
                            alt={prop.address} 
                            className="h-12 w-12 rounded-md object-cover" 
                            referrerPolicy="no-referrer" 
                          />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-sm">{prop.address}</p>
                          <p className="text-xs text-muted-foreground">{prop.beds} beds • {prop.baths} baths • {prop.sqft} sqft</p>
                        </div>
                        <div className="font-semibold text-sm">{prop.price}</div>
                      </div>
                    ))}
                  </div>
                  {importedProperties.length > 3 && (
                    <p className="text-sm text-center text-muted-foreground mt-2">
                      + {importedProperties.length - 3} more properties imported
                    </p>
                  )}
                  <Button variant="outline" className="w-full" onClick={() => setImportedProperties([])}>
                    Import different properties
                  </Button>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" disabled>Back</Button>
              <Button onClick={handleNext} disabled={!importedProperties.length && !isImporting}>
                Continue
              </Button>
            </CardFooter>
          </>
        )}

        {step === 2 && (
          <>
            <CardHeader>
              <CardTitle>WhatsApp Notifications</CardTitle>
              <CardDescription>
                Connect your WhatsApp to receive lead summaries and appointment alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!otpSent ? (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="w-1/3">
                      <Label htmlFor="country">Country</Label>
                      <Select defaultValue="us">
                        <SelectTrigger id="country">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us">+1 (US)</SelectItem>
                          <SelectItem value="uk">+44 (UK)</SelectItem>
                          <SelectItem value="es">+34 (ES)</SelectItem>
                          <SelectItem value="mx">+52 (MX)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-2/3">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="555-0123" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <Button className="w-full" onClick={simulateSendOtp} disabled={!phone || isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Send Verification Code
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2 text-center">
                    <Label htmlFor="otp">Enter the 6-digit code sent to your WhatsApp</Label>
                    <Input 
                      id="otp" 
                      className="text-center text-2xl tracking-widest h-14" 
                      placeholder="------" 
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                  </div>
                  <Button className="w-full" onClick={simulateVerifyOtp} disabled={otp.length < 4 || isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Verify & Continue
                  </Button>
                  <div className="text-center">
                    <Button variant="link" className="text-xs text-muted-foreground" onClick={() => setOtpSent(false)}>
                      Change phone number
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" onClick={handleBack} disabled={isLoading}>Back</Button>
              {!otpSent && <Button variant="outline" onClick={handleNext}>Skip for now</Button>}
            </CardFooter>
          </>
        )}

        {step === 3 && (
          <>
            <CardHeader>
              <CardTitle>AI Agent Configuration</CardTitle>
              <CardDescription>
                Tell your AI agent how to behave when talking to leads.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Agent Personality</Label>
                <RadioGroup value={personality} onValueChange={setPersonality} className="flex flex-col space-y-1 sm:flex-row sm:space-x-4 sm:space-y-0">
                  <div className="flex items-center space-x-2 border rounded-md p-3 flex-1 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setPersonality("informal")}>
                    <RadioGroupItem value="informal" id="informal" />
                    <Label htmlFor="informal" className="cursor-pointer">Friendly & Casual</Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-md p-3 flex-1 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setPersonality("balanced")}>
                    <RadioGroupItem value="balanced" id="balanced" />
                    <Label htmlFor="balanced" className="cursor-pointer">Balanced</Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-md p-3 flex-1 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setPersonality("formal")}>
                    <RadioGroupItem value="formal" id="formal" />
                    <Label htmlFor="formal" className="cursor-pointer">Professional & Formal</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="docs">Required Documents for Qualification</Label>
                <Input 
                  id="docs" 
                  placeholder="e.g. ID, Proof of Income, Pre-approval letter" 
                  value={docs}
                  onChange={(e) => setDocs(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">The AI will ask leads for these documents if they want to proceed.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="negative">Restrictions (What NOT to do)</Label>
                <Textarea 
                  id="negative" 
                  placeholder="e.g. Do not promise discounts. Do not give legal advice." 
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  className="h-20"
                />
              </div>

              <div className="space-y-2">
                <Label>Additional Knowledge Base</Label>
                <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center bg-muted/20">
                  <FileText className="h-6 w-6 text-muted-foreground mb-2" />
                  <p className="text-sm font-medium mb-1">Upload FAQs or Agency Info</p>
                  <p className="text-xs text-muted-foreground mb-3">PDF, DOCX, or TXT</p>
                  <Button variant="outline" size="sm">Browse Files</Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" onClick={handleBack}>Back</Button>
              <Button onClick={handleNext}>Continue</Button>
            </CardFooter>
          </>
        )}

        {step === 4 && (
          <>
            <CardHeader>
              <CardTitle>Connect Calendar</CardTitle>
              <CardDescription>
                Allow the AI agent to schedule property visits and calls directly on your calendar.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 flex flex-col items-center py-8">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Calendar className="h-10 w-10 text-primary" />
              </div>
              
              {!calendarConnected ? (
                <>
                  <p className="text-center text-sm text-muted-foreground max-w-md">
                    When a lead is qualified, the AI will offer available time slots from your calendar and book appointments automatically.
                  </p>
                  <Button size="lg" className="mt-4 w-full max-w-sm" onClick={simulateConnectCalendar} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Connect Google Calendar
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex items-center text-green-600 mb-2">
                    <CheckCircle2 className="h-6 w-6 mr-2" />
                    <span className="text-lg font-medium">Calendar Connected</span>
                  </div>
                  <p className="text-center text-sm text-muted-foreground">
                    Your agent can now schedule appointments.
                  </p>
                </>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" onClick={handleBack} disabled={isLoading}>Back</Button>
              <Button onClick={handleNext} disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Finish Setup"}
              </Button>
            </CardFooter>
          </>
        )}
      </Card>
    </div>
  )
}
