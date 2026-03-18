"use client";

import React, { useEffect } from 'react';

import {
  Github,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

import { CardHover } from './components/card-hover';
import { SquareSwitch } from '@/components/customs/SquareSwitch';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/common';
import { toPng } from "html-to-image";

export default function DevCard() {
	const [selectedMode, setSelectedMode] = React.useState< "vertical" | "horizontal">("vertical");
  const [currentTab, setCurrentTab] = React.useState<"embed" | "customize">("embed");
  const isMobile = useIsMobile(1020);
  useEffect(() => {
    if(isMobile){
      setSelectedMode("vertical")
    }
  }, [isMobile])

  const ref = React.useRef<HTMLDivElement | any>(null);  
  const htmlToImageConvert = () => {
    toPng(ref.current, { cacheBust: false })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "my-card.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  };

	return (
		<div className="flex justify-center w-full p-4 md:p-0 max-w-[701px]">
			<div className="w-full max-w-3xl rounded-lg border p-6 shadow-sm">
				<h1 className="text-2xl font-bold mb-6">DevCard</h1>

				<div className="text-center mb-8 w-full overflow-x-scroll scrollbar-none">
					<h2 className="text-3xl font-bold mb-4">Share your #DevCard!</h2>
					<RadioGroup
						defaultValue="vertical"
						onValueChange={(value) => setSelectedMode(value as "vertical" | "horizontal")}
						value={selectedMode}
						className="flex justify-center space-x-4 mb-8"
					>
						<div className="flex items-center space-x-2">
							<RadioGroupItem value="vertical" id="vertical" />
							<Label htmlFor="vertical">Vertical</Label>
						</div>
						<div className="md:flex hidden items-center space-x-2">
							<RadioGroupItem value="horizontal" id="horizontal" />
							<Label htmlFor="horizontal">Horizontal</Label>
						</div>
					</RadioGroup>

					<div ref={ref} className='w-full h-auto'><CardHover  mode={selectedMode} /></div>

					<Button className="mt-8 px-8 py-3 text-lg font-semibold rounded-md bg-black text-white hover:bg-gray-800" onClick={htmlToImageConvert}>
						Download DevCard
					</Button>
				</div>

        <Tabs defaultValue="embed" className="w-full mt-12" value={currentTab} onValueChange={(value) => setCurrentTab(value as "embed" | "customize")} >
					<TabsList className="flex justify-start gap-3 bg-transparent pb-4 border-b border-border rounded-none w-full">
						<TabsTrigger value="embed" className={cn("!shadow-none font-semibold text-[15px] h-10 rounded-lg px-4 max-w-fit", currentTab === "embed" && "!bg-muted !text-muted-foreground")}>Embed</TabsTrigger>
						<TabsTrigger value="customize" className={cn("!shadow-none font-semibold text-[15px] h-10 rounded-lg px-4 max-w-fit", currentTab === "customize" && "!bg-muted !text-muted-foreground")}>Customize</TabsTrigger>
					</TabsList>
					<TabsContent value="embed" className="pt-6">
						<p className="text-sm text-gray-600 mb-6">
							Show off your daily.dev activity easily by adding your DevCard to GitHub, your
							website, or use it as a dynamic Twitter cover (now called X, but we still like the old
							name better).
						</p>

						<div className="mb-8">
							<div className="flex items-center gap-2 mb-3">
								<Github className="w-5 h-5" />
								<h3 className="text-lg font-semibold">Embed the DevCard on your GitHub profile</h3>
							</div>
							<p className="text-sm text-gray-600 mb-4">
								Find out how to put your DevCard in your GitHub README and make it update
								automatically using GitHub Actions.{" "}
								<a
									href="#"
									className="text-blue-600 hover:underline"
									target="_blank"
									rel="noopener noreferrer"
								>
									Full tutorial
								</a>
							</p>
							<div className="relative rounded-md bg-gray-100 dark:bg-gray-800 p-4 text-sm font-mono break-all">
								<Textarea
									readOnly
									value={`<a href="https://app.daily.dev/datnguyengw"><img src="https://api.daily.dev/devcards/v2/PvydYUL6JKU7csCGXKIKL.png?type=default&r=ttl" width="356" alt="Last_Lactuca's Dev Card"/></a>`}
									className="w-full h-24 resize-none border-none bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
								/>
								<Button
									variant="outline"
									size="sm"
									className="absolute top-2 right-2 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100"
									onClick={() => {
										navigator.clipboard.writeText(
											`<a href="https://app.daily.dev/datnguyengw"><img src="https://api.daily.dev/devcards/v2/PvydYUL6JKU7csCGXKIKL.png?type=default&r=ttl" width="356" alt="Last_Lactuca's Dev Card"/></a>`
										);
										alert("Code copied to clipboard!");
									}}
								>
									Copy code
								</Button>
							</div>
						</div>

						<div>
							<div className="flex items-center gap-2 mb-3">
								<X className="w-5 h-5" />
								<h3 className="text-lg font-semibold">Use as X header</h3>
							</div>
							<p className="text-sm text-gray-600 mb-4">
								Level up your Twitter game with a DevCard header image!
							</p>
							<Button className="px-6 py-2 rounded-md bg-black text-white hover:bg-gray-800">
								Download X cover image
							</Button>
						</div>
					</TabsContent>
					<TabsContent value="customize" className="pt-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Theme</h3>
                <RadioGroup defaultValue="purple" className="flex space-x-3">
                  <RadioGroupItem value="purple" id="theme-purple" className="sr-only" />
                  <Label
                    htmlFor="theme-purple"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #a78bfa, #8b5cf6)" }}
                  >
                    <span className="sr-only">Purple Theme</span>
                  </Label>

                  <RadioGroupItem value="gray" id="theme-gray" className="sr-only" />
                  <Label
                    htmlFor="theme-gray"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #d1d5db, #9ca3af)" }}
                  >
                    <span className="sr-only">Gray Theme</span>
                  </Label>

                  <RadioGroupItem value="gold" id="theme-gold" className="sr-only" />
                  <Label
                    htmlFor="theme-gold"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #fcd34d, #fbbf24)" }}
                  >
                    <span className="sr-only">Gold Theme</span>
                  </Label>

                  <RadioGroupItem value="silver" id="theme-silver" className="sr-only" />
                  <Label
                    htmlFor="theme-silver"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #e5e7eb, #d1d5db)" }}
                  >
                    <span className="sr-only">Silver Theme</span>
                  </Label>

                  <RadioGroupItem value="light-gold" id="theme-light-gold" className="sr-only" />
                  <Label
                    htmlFor="theme-light-gold"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #fef08a, #fde047)" }}
                  >
                    <span className="sr-only">Light Gold Theme</span>
                  </Label>

                  <RadioGroupItem value="light-green" id="theme-light-green" className="sr-only" />
                  <Label
                    htmlFor="theme-light-green"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #a7f3d0, #6ee7b7)" }}
                  >
                    <span className="sr-only">Light Green Theme</span>
                  </Label>

                  <RadioGroupItem value="light-purple" id="theme-light-purple" className="sr-only" />
                  <Label
                    htmlFor="theme-light-purple"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #d8b4fe, #c084fc)" }}
                  >
                    <span className="sr-only">Light Purple Theme</span>
                  </Label>

                  <RadioGroupItem value="light-pink" id="theme-light-pink" className="sr-only" />
                  <Label
                    htmlFor="theme-light-pink"
                    className="w-8 h-8 rounded-full border-2 border-transparent data-[state=checked]:border-purple-600 flex items-center justify-center cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #fbcfe8, #f472b6)" }}
                  >
                    <span className="sr-only">Light Pink Theme</span>
                  </Label>
                </RadioGroup>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Cover image</h3>
                <p className="text-sm text-gray-600 mb-4">
                  You can use our default image or update the image by editing your profile
                </p>
                <RadioGroup defaultValue="default-cover" className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="default-cover" id="cover-default" />
                    <Label htmlFor="cover-default">Default</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="profile-cover" id="cover-profile" />
                    <Label htmlFor="cover-profile">Use profile cover</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Profile image</h3>
                <div className="flex items-center gap-2">
                  <SquareSwitch id="show-border" />
                  <Label htmlFor="show-border">Show border</Label>
                </div>
              </div>

              <Button variant="outline" className="px-6 py-2 rounded-md bg-black text-white hover:bg-gray-800">Save</Button>
            </div>
          </TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
