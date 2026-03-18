"use client"

import { Diamond } from 'lucide-react';

import {
  Card,
  CardContent,
} from '@/components/ui/card';

const corePackages = [
  { cores: 100, price: "$1.22" },
  { cores: 300, price: "$3.67" },
  { cores: 600, price: "$7.33" },
  { cores: 1200, price: "$14.67" },
  { cores: 2400, price: "$29.33" },
  { cores: 5000, price: "$61.11" },
  { cores: 8000, price: "$97.78" },
  { cores: 12000, price: "$146.67" },
  { cores: 25000, price: "$305.55" },
]

interface CorePackageListProps {
  onSelect?: (cores: number, price: string) => void
}

export function CorePackageList({ onSelect }: CorePackageListProps) {
  return (
    <div className="gap-3 flex flex-col">
      {corePackages.map((pkg) => (
        <Card
          key={pkg.cores}
          className="cursor-pointer transition-all bg-muted h-12 p-0 m-0 border-none shadow-none"
          onClick={() => onSelect?.(pkg.cores, pkg.price)}
        >
          <CardContent className="px-2 h-full">
            <div className="flex items-center h-full justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
                  <Diamond className="h-5 w-5 text-orange-500" />
                </div>
                <span className="font-medium">{pkg.cores.toLocaleString()} Cores</span>
              </div>
              <span className="font-semibold text-muted-foreground">{pkg.price}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
