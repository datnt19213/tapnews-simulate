"use client"

import {
  ChevronLeft,
  Diamond,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import PageContainer from '@/providers/page-container';

import { CorePackageList } from './components/core-list';
import { FAQSection } from './components/faq';

export default function GetMoreCores() {
  const handlePackageSelect = (cores: number, price: string) => {
    console.log(`Selected ${cores} cores for ${price}`)
    // Handle package selection logic here
  }

  return (
    <PageContainer className="min-h-screen max-[1020px]:!pt-0 bg-background">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b relative">
        <Link href="/core-wallet" className="gap-2 flex items-center h-8">
          <ChevronLeft className="h-4 w-4" />
          Back
        </Link>

        <div className="flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
          <div className="font-bold text-lg">daily.dev</div>
        </div>

      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
              <Diamond className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">Get More Cores</h1>
              <p className="text-muted-foreground">Choose how many Cores to buy.</p>
            </div>
          </div>

          {/* Core Packages */}
          <CorePackageList onSelect={handlePackageSelect} />
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-[1020px] mx-auto">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="gap-1">
                  <Diamond className="h-3 w-3" />0
                </Badge>
              </div>

              <div>
                <h1 className="text-3xl font-bold mb-2">Get More Cores</h1>
                <p className="text-muted-foreground">Choose how many Cores to buy.</p>
              </div>

              <CorePackageList onSelect={handlePackageSelect} />
            </div>

            {/* Right Column - Illustration */}
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative flex items-center justify-center">
                  {/* Illustration placeholder - you can replace this with the actual illustration */}
                  <div className="relative">
                    <div className="absolute -top-20 left-1/2 transform -translate-x-1/2">
                      <div className="w-24 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl opacity-80 transform rotate-12"></div>
                    </div>
                    <div className="w-32 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                        <Diamond className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16 max-w-2xl mx-auto">
            <FAQSection />
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
