"use client"

import * as React from "react"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
  Search,
  TrendingUp,
  Globe
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const [marketResult, setMarketResult] = React.useState<null | { symbol: string, price: string, change: string }>(null)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  // Simulated "Search the Internet" function for market data
  const handleMarketSearch = (symbol: string) => {
    // In a real app, this would call an API route to fetch data
    // Simulating delay
    setTimeout(() => {
      const mockPrice = (Math.random() * 1000).toFixed(2)
      const mockChange = (Math.random() * 5 * (Math.random() > 0.5 ? 1 : -1)).toFixed(2)
      setMarketResult({
        symbol: symbol.toUpperCase(),
        price: mockPrice,
        change: mockChange
      })
    }, 500)
  }

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm hover:bg-accent hover:text-accent-foreground"
      >
        <Search className="h-4 w-4" />
        <span className="hidden lg:inline-flex">Search...</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search market (e.g., $AAPL)..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          {marketResult && (
             <CommandGroup heading="Market Search Result">
               <CommandItem>
                 <TrendingUp className="mr-2 h-4 w-4" />
                 <span>{marketResult.symbol}</span>
                 <span className="ml-auto font-bold">${marketResult.price}</span>
                 <span className={`ml-2 text-xs ${Number(marketResult.change) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                   {Number(marketResult.change) >= 0 ? '+' : ''}{marketResult.change}%
                 </span>
               </CommandItem>
             </CommandGroup>
          )}

          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => handleMarketSearch("AAPL")}>
              <Globe className="mr-2 h-4 w-4" />
              <span>Get Quote: Apple (AAPL)</span>
            </CommandItem>
            <CommandItem onSelect={() => handleMarketSearch("BTC")}>
              <Globe className="mr-2 h-4 w-4" />
              <span>Get Quote: Bitcoin (BTC)</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />
          
          <CommandGroup heading="Navigation">
            <CommandItem>
              <CreditCard className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <Calendar className="mr-2 h-4 w-4" />
              <span>Transactions</span>
            </CommandItem>
            <CommandItem>
              <Calculator className="mr-2 h-4 w-4" />
              <span>Goal Simulator</span>
            </CommandItem>
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Settings">
            <CommandItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
