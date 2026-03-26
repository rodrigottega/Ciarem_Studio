import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Search, Plus, MoreHorizontal, Upload, Home, Edit, Trash2 } from "lucide-react"

const initialProperties = [
  { id: 1, address: "123 Main St, New York, NY", price: "$450,000", beds: 3, baths: 2, sqft: 1200, status: "Available", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80" },
  { id: 2, address: "456 Park Ave, New York, NY", price: "$850,000", beds: 4, baths: 3, sqft: 2100, status: "Available", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80" },
  { id: 3, address: "789 Broadway, Brooklyn, NY", price: "$320,000", beds: 2, baths: 1, sqft: 850, status: "Pending", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80" },
  { id: 4, address: "101 Elm St, Queens, NY", price: "$550,000", beds: 3, baths: 2, sqft: 1500, status: "Sold", image: "https://images.unsplash.com/photo-1600607687931-ceeb66d187d4?auto=format&fit=crop&w=400&q=80" },
  { id: 5, address: "202 Maple Dr, Staten Island, NY", price: "$620,000", beds: 4, baths: 2.5, sqft: 1800, status: "Available", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=400&q=80" },
]

export default function Properties() {
  const [searchQuery, setSearchQuery] = useState("")
  const [properties, setProperties] = useState(initialProperties)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredProperties = properties.filter(prop => 
    prop.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAddDialogOpen(false)
    // In a real app, this would add the property to state/backend
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">Manage your inventory and AI knowledge base.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Property
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Property</DialogTitle>
                <DialogDescription>
                  Enter the details of the new property to add it to your inventory.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddProperty}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="address" className="text-right">Address</Label>
                    <Input id="address" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="price" className="text-right">Price</Label>
                    <Input id="price" placeholder="$" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="beds" className="text-right">Beds</Label>
                    <Input id="beds" type="number" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="baths" className="text-right">Baths</Label>
                    <Input id="baths" type="number" step="0.5" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="sqft" className="text-right">Sq Ft</Label>
                    <Input id="sqft" type="number" className="col-span-3" required />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save Property</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader className="p-4 pb-0">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search properties by address..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProperties.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No properties found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredProperties.map((prop) => (
                  <TableRow key={prop.id}>
                    <TableCell>
                      <div className="h-12 w-16 overflow-hidden rounded-md bg-muted">
                        <img src={prop.image} alt={prop.address} className="h-full w-full object-cover" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{prop.address}</TableCell>
                    <TableCell className="font-semibold">{prop.price}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {prop.beds} beds • {prop.baths} baths • {prop.sqft} sqft
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        prop.status === 'Available' ? 'bg-green-100 text-green-800' :
                        prop.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {prop.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" /> Edit details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Home className="mr-2 h-4 w-4" /> View on Mini-page
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete property
                          </DropdownMenuItem>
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
