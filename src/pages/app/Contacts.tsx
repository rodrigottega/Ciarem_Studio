import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Search, MoreHorizontal, Filter, Download, MessageSquare, Calendar, User, Phone, CheckCircle2, XCircle, Clock } from "lucide-react"

const mockLeads = [
  { id: 1, name: "Alice Smith", phone: "+1 555-0101", status: "qualified", property: "456 Park Ave", date: "Oct 24, 2023", appointment: "Oct 26, 2:00 PM", attendance: "pending" },
  { id: 2, name: "Bob Johnson", phone: "+1 555-0102", status: "scheduled", property: "123 Main St", date: "Oct 23, 2023", appointment: "Oct 25, 10:00 AM", attendance: "showed" },
  { id: 3, name: "Charlie Brown", phone: "+1 555-0103", status: "rejected", property: "789 Broadway", date: "Oct 22, 2023", appointment: null, attendance: null },
  { id: 4, name: "Diana Prince", phone: "+1 555-0104", status: "qualified", property: "456 Park Ave", date: "Oct 21, 2023", appointment: "Oct 24, 3:30 PM", attendance: "no-show" },
  { id: 5, name: "Evan Wright", phone: "+1 555-0105", status: "new", property: "123 Main St", date: "Oct 24, 2023", appointment: null, attendance: null },
]

export default function Contacts() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedLead, setSelectedLead] = useState<any>(null)

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) || lead.phone.includes(searchQuery)
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "qualified": return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Qualified</Badge>
      case "scheduled": return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Scheduled</Badge>
      case "rejected": return <Badge variant="destructive" className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
      case "new": return <Badge variant="secondary" className="bg-gray-100 text-gray-800 hover:bg-gray-100">New</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  const getAttendanceBadge = (attendance: string | null) => {
    if (!attendance) return null
    switch (attendance) {
      case "showed": return <Badge variant="outline" className="border-green-200 text-green-700"><CheckCircle2 className="mr-1 h-3 w-3" /> Showed up</Badge>
      case "no-show": return <Badge variant="outline" className="border-red-200 text-red-700"><XCircle className="mr-1 h-3 w-3" /> No show</Badge>
      case "pending": return <Badge variant="outline" className="border-blue-200 text-blue-700"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
          <p className="text-muted-foreground">Manage your leads and view AI conversations.</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader className="p-4 pb-0">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search leads..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Appointment</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No leads found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell>{lead.phone}</TableCell>
                    <TableCell>{getStatusBadge(lead.status)}</TableCell>
                    <TableCell className="text-muted-foreground">{lead.property}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm">{lead.appointment || "-"}</span>
                        {getAttendanceBadge(lead.attendance)}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedLead(lead)}>
                            View Details
                          </Button>
                        </SheetTrigger>
                        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
                          <SheetHeader className="mb-6">
                            <SheetTitle>Lead Details</SheetTitle>
                            <SheetDescription>
                              Review lead information and AI conversation history.
                            </SheetDescription>
                          </SheetHeader>
                          
                          {selectedLead && (
                            <div className="space-y-6">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                                    <User className="h-6 w-6 text-muted-foreground" />
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-lg">{selectedLead.name}</h3>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                                      <Phone className="h-3 w-3" /> {selectedLead.phone}
                                    </p>
                                  </div>
                                </div>
                                {getStatusBadge(selectedLead.status)}
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <p className="text-sm font-medium text-muted-foreground">Interested In</p>
                                  <p className="text-sm font-medium">{selectedLead.property}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm font-medium text-muted-foreground">Last Active</p>
                                  <p className="text-sm font-medium">{selectedLead.date}</p>
                                </div>
                                {selectedLead.appointment && (
                                  <div className="space-y-1 col-span-2">
                                    <p className="text-sm font-medium text-muted-foreground">Scheduled Appointment</p>
                                    <div className="flex items-center gap-2">
                                      <Calendar className="h-4 w-4 text-primary" />
                                      <p className="text-sm font-medium">{selectedLead.appointment}</p>
                                      {getAttendanceBadge(selectedLead.attendance)}
                                    </div>
                                  </div>
                                )}
                              </div>

                              <div className="space-y-4">
                                <h4 className="font-semibold flex items-center gap-2 border-b pb-2">
                                  <MessageSquare className="h-4 w-4" />
                                  AI Conversation History
                                </h4>
                                <div className="space-y-4 bg-muted/30 p-4 rounded-lg">
                                  <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-muted-foreground ml-2">AI Agent</span>
                                    <div className="bg-white border rounded-2xl rounded-tl-sm px-4 py-2 text-sm shadow-sm w-fit max-w-[85%]">
                                      Hi there! I'm the virtual assistant for Jane Doe Real Estate. How can I help you today?
                                    </div>
                                  </div>
                                  <div className="flex flex-col gap-1 items-end">
                                    <span className="text-xs font-semibold text-muted-foreground mr-2">{selectedLead.name}</span>
                                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 text-sm shadow-sm w-fit max-w-[85%]">
                                      I'm interested in the property at {selectedLead.property}. Is it still available?
                                    </div>
                                  </div>
                                  <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-muted-foreground ml-2">AI Agent</span>
                                    <div className="bg-white border rounded-2xl rounded-tl-sm px-4 py-2 text-sm shadow-sm w-fit max-w-[85%]">
                                      Yes, it is! It's a beautiful 4-bed, 3-bath home. Would you like to schedule a visit? I have openings this Thursday and Friday.
                                    </div>
                                  </div>
                                  <div className="flex flex-col gap-1 items-end">
                                    <span className="text-xs font-semibold text-muted-foreground mr-2">{selectedLead.name}</span>
                                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 text-sm shadow-sm w-fit max-w-[85%]">
                                      Thursday at 3:30 PM works for me.
                                    </div>
                                  </div>
                                  <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-muted-foreground ml-2">AI Agent</span>
                                    <div className="bg-white border rounded-2xl rounded-tl-sm px-4 py-2 text-sm shadow-sm w-fit max-w-[85%]">
                                      Perfect. I've scheduled your visit for Thursday at 3:30 PM. Jane will meet you there. Please bring a valid ID. See you soon!
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex gap-2 pt-4">
                                <Button className="w-full">
                                  <MessageSquare className="mr-2 h-4 w-4" />
                                  Take Over Chat
                                </Button>
                                <Button variant="outline" className="w-full">Edit Status</Button>
                              </div>
                            </div>
                          )}
                        </SheetContent>
                      </Sheet>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(lead.phone)}>
                            Copy phone number
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Mark as Qualified</DropdownMenuItem>
                          <DropdownMenuItem>Mark as Rejected</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete lead</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
