'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { Child } from '@/lib/types'

interface ChildFilterProps {
  children: Child[]
  selectedChildId: string | null
  onSelect: (childId: string | null) => void
}

export function ChildFilter({ children, selectedChildId, onSelect }: ChildFilterProps) {
  if (children.length === 0) {
    return null
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        variant={selectedChildId === null ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => onSelect(null)}
        className="text-xs"
      >
        All Kids
      </Button>
      
      {children.map((child) => (
        <Button
          key={child.id}
          variant={selectedChildId === child.id ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => onSelect(child.id)}
          className={cn(
            'text-xs gap-1.5',
            selectedChildId === child.id && 'ring-2 ring-offset-1'
          )}
          style={{
            '--tw-ring-color': selectedChildId === child.id ? child.color : undefined
          } as React.CSSProperties}
        >
          <span 
            className="w-2 h-2 rounded-full" 
            style={{ backgroundColor: child.color }}
          />
          {child.name}
        </Button>
      ))}
    </div>
  )
}
