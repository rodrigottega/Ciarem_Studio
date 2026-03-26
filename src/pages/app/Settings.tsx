import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Calendar, CheckCircle2, CreditCard, Loader2, Trash2, User } from "lucide-react"

export default function Settings() {
  const [isCalendarConnected, setIsCalendarConnected] = useState(true)
  const [isConnecting, setIsConnecting] = useState(false)
  const [plan, setPlan] = useState("free") // "free" or "pro"
  const [isUpgrading, setIsUpgrading] = useState(false)

  const handleConnectCalendar = () => {
    setIsConnecting(true)
    setTimeout(() => {
      setIsCalendarConnected(!isCalendarConnected)
      setIsConnecting(false)
    }, 1500)
  }

  const handleUpgrade = () => {
    setIsUpgrading(true)
    setTimeout(() => {
      setPlan("pro")
      setIsUpgrading(false)
    }, 2000)
  }

  const handleCancelSubscription = () => {
    setIsUpgrading(true)
    setTimeout(() => {
      setPlan("free")
      setIsUpgrading(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account, billing, and integrations.</p>
      </div>

      <Tabs defaultValue="account" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="danger">Danger</TabsTrigger>
        </TabsList>
        
        <TabsContent value="account" className="space-y-6 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Update your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="jane@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" defaultValue="+1 555-0123" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your password.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="secondary">Update Password</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Connected Apps</CardTitle>
              <CardDescription>Manage third-party integrations for your AI agent.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-muted rounded-full flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Google Calendar</h4>
                    <p className="text-sm text-muted-foreground">
                      {isCalendarConnected ? "Connected to jane@example.com" : "Not connected"}
                    </p>
                  </div>
                </div>
                <Button 
                  variant={isCalendarConnected ? "outline" : "default"} 
                  onClick={handleConnectCalendar}
                  disabled={isConnecting}
                >
                  {isConnecting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  {isCalendarConnected ? "Disconnect" : "Connect"}
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold">WhatsApp Notifications</h4>
                    <p className="text-sm text-muted-foreground">Connected to +1 555-0123</p>
                  </div>
                </div>
                <Button variant="outline">Manage</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plan</CardTitle>
              <CardDescription>Manage your billing and plan details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {plan === "free" ? (
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="border rounded-lg p-6 border-primary/50 bg-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">Current</div>
                    <h3 className="text-xl font-bold mb-2">Free Plan</h3>
                    <p className="text-3xl font-bold mb-4">$0<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                    <ul className="space-y-2 mb-6 text-sm">
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Up to 5 properties</li>
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> 50 AI conversations/mo</li>
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Basic mini-page</li>
                    </ul>
                    <Button variant="outline" className="w-full" disabled>Active</Button>
                  </div>

                  <div className="border rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-2">Pro Plan</h3>
                    <p className="text-3xl font-bold mb-4">$49<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                    <ul className="space-y-2 mb-6 text-sm">
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Unlimited properties</li>
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Unlimited AI conversations</li>
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Custom domain</li>
                      <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" /> Calendar integration</li>
                    </ul>
                    <Button className="w-full" onClick={handleUpgrade} disabled={isUpgrading}>
                      {isUpgrading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Upgrade to Pro"}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-6 border rounded-lg bg-primary/5 border-primary/20">
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        Pro Plan <Badge className="bg-primary text-primary-foreground">Active</Badge>
                      </h3>
                      <p className="text-muted-foreground mt-1">Your next billing date is Nov 24, 2023.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">$49.00</p>
                      <p className="text-sm text-muted-foreground">per month</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Payment Method</h4>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <CreditCard className="h-6 w-6 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Visa ending in 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button variant="destructive" onClick={handleCancelSubscription} disabled={isUpgrading}>
                      {isUpgrading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Cancel Subscription"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="danger" className="space-y-6 pt-4">
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions for your account.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Once you delete your account, there is no going back. Please be certain.
                All your properties, leads, and AI configurations will be permanently deleted.
              </p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your
                      account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                      Yes, delete my account
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
