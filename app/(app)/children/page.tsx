'use client'

import { useState } from 'react'
import { Plus, User, Trash2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'
import useSWR from 'swr'
import type { Child } from '@/lib/types'
import { CHILD_COLORS } from '@/lib/types'
import { cn } from '@/lib/utils'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function ChildrenPage() {
  const { data: children, mutate } = useSWR<Child[]>('/api/children', fetcher)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newChildName, setNewChildName] = useState('')
  const [selectedColor, setSelectedColor] = useState(CHILD_COLORS[0].value)
  const [isLoading, setIsLoading] = useState(false)

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newChildName.trim()) {
      toast.error('Please enter a name')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newChildName.trim(),
          color: selectedColor,
        }),
      })

      if (!response.ok) throw new Error('Failed to add child')

      await mutate()
      setNewChildName('')
      setSelectedColor(CHILD_COLORS[0].value)
      setIsAddDialogOpen(false)
      toast.success('Child added successfully')
    } catch {
      toast.error('Failed to add child')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteChild = async (childId: string) => {
    try {
      const response = await fetch(`/api/children/${childId}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete child')

      await mutate()
      toast.success('Child removed')
    } catch {
      toast.error('Failed to remove child')
    }
  }

  return (
    <div className="px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">My Kids</h1>
          <p className="text-muted-foreground">
            Manage your children&apos;s profiles
          </p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Child
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleAddChild}>
              <DialogHeader>
                <DialogTitle>Add a Child</DialogTitle>
                <DialogDescription>
                  Add a new child to organize their school items
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter child's name"
                    value={newChildName}
                    onChange={(e) => setNewChildName(e.target.value)}
                    disabled={isLoading}
                    autoFocus
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="flex flex-wrap gap-2">
                    {CHILD_COLORS.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        className={cn(
                          'w-10 h-10 rounded-full transition-all',
                          selectedColor === color.value 
                            ? 'ring-2 ring-offset-2 ring-foreground scale-110' 
                            : 'hover:scale-105'
                        )}
                        style={{ backgroundColor: color.value }}
                        onClick={() => setSelectedColor(color.value)}
                        aria-label={color.name}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Child'
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Children List */}
      {!children ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : children.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold mb-2">No children added yet</h2>
            <p className="text-muted-foreground text-center mb-6 max-w-xs">
              Add your children to organize school items by kid
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Your First Child
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {children.map((child) => (
            <Card key={child.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: child.color }}
                  >
                    {child.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium">{child.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Added {new Date(child.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Remove {child.name}?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will remove {child.name} from your account. Action items associated with {child.name} will not be deleted.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDeleteChild(child.id)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Remove
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
