"use client";
import React from 'react';

import {
  AtSign,
  CheckIcon,
  ChevronDown,
  PlusIcon,
  UserRound,
} from 'lucide-react';

import {
  DailyInputComplex,
  DailyTextareaComplex,
  FlexLayout,
} from '@/components/customs';
import PopoverAdvance from '@/components/customs/PopoverAdvance';
import { SquareSwitch } from '@/components/customs/SquareSwitch';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Label } from '@/components/ui/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const listTech = [
	{value: "javascript", name: "JavaScript"},
	{value: "python", name: "Python"},
	{value: "java", name: "Java"},
	{value: "csharp", name: "C#"},
	{value: "ruby", name: "Ruby"},
	{value: "go", name: "Go"},
	{value: "rust", name: "Rust"},
	{value: "typescript", name: "TypeScript"},
	{value: "php", name: "PHP"},
	{value: "swift", name: "Swift"},
	{value: "kotlin", name: "Kotlin"},
	{value: "dart", name: "Dart"},
	{value: "elixir", name: "Elixir"},
	{value: "scala", name: "Scala"},
	{value: "haskell", name: "Haskell"},
	{value: "clojure", name: "Clojure"},
	{value: "lua", name: "Lua"},
	{value: "groovy", name: "Groovy"},
	{value: "perl", name: "Perl"},
	{value: "r", name: "R"},
	{value: "sql", name: "SQL"},
	{value: "bash", name: "Bash"},
	{value: "powershell", name: "PowerShell"},
	{value: "c", name: "C"},
	{value: "cpp", name: "C++"},
	{value: "objective-c", name: "Objective-C"},
	{value: "assembly", name: "Assembly"},
	{value: "matlab", name: "MATLAB"},
	{value: "julia", name: "Julia"},
	{value: "fsharp", name: "F#"},
	{value: "elisp", name: "Emacs Lisp"},
	{value: "ocaml", name: "OCaml"},
	{value: "fortran", name: "Fortran"},
	{value: "ada", name: "Ada"},
	{value: "vhdl", name: "VHDL"},
	{value: "verilog", name: "Verilog"},
	{value: "sql", name: "SQL"},
	{value: "graphql", name: "GraphQL"},
	{value: "html", name: "HTML"},
	{value: "css", name: "CSS"},
	{value: "sass", name: "Sass"},
	{value: "less", name: "Less"},
	{value: "stylus", name: "Stylus"},
	{value: "markdown", name: "Markdown"},
	{value: "yaml", name: "YAML"},
	{value: "json", name: "JSON"},
	{value: "xml", name: "XML"},
	{value: "toml", name: "TOML"},
	{value: "ini", name: "INI"},
	{value: "csv", name: "CSV"},
	{value: "protobuf", name: "Protocol Buffers"},
	{value: "thrift", name: "Apache Thrift"},
	{value: "avro", name: "Apache Avro"},
	{value: "capnp", name: "Cap'n Proto"},
	{value: "msgpack", name: "MessagePack"},
	{value: "bson", name: "BSON"},
	{value: "cbor", name: "CBOR"},
	{value: "parquet", name: "Apache Parquet"},
	{value: "orc", name: "Apache ORC"},
];

export const SquadDetail = () => {
	const [show, setShow] = React.useState<boolean>(false);
	const [countLetters, setCountLetters] = React.useState<number>(0);
	const [description, setDescription] = React.useState<string>("");
	function handleShowDescription(): void {
		setShow(true);
	}

	function handleTextAreaChange(e: React.ChangeEvent<HTMLTextAreaElement>): void {
		const text = e.target.value.slice(0, 250);
		setDescription(text);
		setCountLetters(text.length);
		e.target.value = text;
	}

	return (
		<FlexLayout direction="col" className="w-full h-full px-4 gap-3">
			<h3 className="!text-lg font-bold text-black dark:text-white">Squad details</h3>
			<FlexLayout direction="col" className="w-full gap-3">
				<DailyInputComplex
					placeholder="Name your Squad"
					id={"squad-name"}
					titleInput={"Name your Squad"}
					prefixComp={<UserRound className="size-5 text-black dark:text-white" />}
				/>
				<DailyInputComplex
					placeholder="Squad handle"
					id={"squad-handle"}
					titleInput={"Squad handle"}
					prefixComp={<AtSign className="size-5 text-black dark:text-white" />}
				/>
				{!show && (
					<div
						className="flex items-center gap-2 cursor-pointer px-4 h-10 mb-4"
						onClick={() => handleShowDescription()}
					>
						<PlusIcon className="size-5 text-gray-500 dark:text-white" />
						<span className="text-sm text-gray-500 dark:white">Add desscription (recommended)</span>
					</div>
				)}
				{show && (
					<FlexLayout direction="col" className="w-full gap-2">
						<DailyTextareaComplex
							placeholder="Squad description"
							id={"squad-description"}
							titleTextarea={"Squad description"}
							onChange={(e) => handleTextAreaChange(e)}
							suffixComp={
								<span className="text-xs text-gray-500 dark:text-gray-400 absolute bottom-2 right-4">
									{countLetters}/250
								</span>
							}
						/>
						<span className="!text-xs text-gray-500 dark:text-gray-400 m-3">(optional)</span>
					</FlexLayout>
				)}
			</FlexLayout>
		</FlexLayout>
	);
};
export const SquadType = () => {
	const [value, setValue] = React.useState<string>("public");

	return (
		<FlexLayout direction="col" className="w-full h-full px-4 gap-3">
			<h3 className="!text-lg font-bold text-black dark:text-white">Squad type</h3>
			<RadioGroup defaultValue="public" value={value} onValueChange={setValue} className="w-full">
				<Label htmlFor="public" className="flex items-start space-x-2 cursor-pointer mb-3 group">
					<RadioItem value="public" currentValue={value} />
					<PublicSquadSelection />
				</Label>
				<Label htmlFor="private" className="flex items-start space-x-2 cursor-pointer group">
					<RadioItem value="private" currentValue={value} />
					<FlexLayout direction="col" className="w-full gap-2">
						<label htmlFor="public" className="text-sm font-semibold text-black dark:text-white">
							Private
						</label>
						<span className="text-[15px] text-gray-500 dark:text-gray-400 ">
							Squad is invite-only, hidden from the directory, and perfect for teams and smaller
							groups of people who know each other and want to collaborate privately.
						</span>
					</FlexLayout>
				</Label>
			</RadioGroup>
		</FlexLayout>
	);
};

const PublicSquadSelection = () => {
	const [langSelected, setLangSelected] = React.useState<string>(listTech[0].value);
	const [showDrawer, setShowDrawer] = React.useState<boolean>(false);
	return (
		<FlexLayout direction="col" className="w-full gap-2">
			<label htmlFor="public" className="text-sm font-semibold text-black dark:text-white">
				Public
			</label>
			<span className="text-[15px] text-gray-500 dark:text-gray-400 ">
				Squad is searchable, publicly listed in our squad directory, and open for everyone to join.
				It’s ideal for building a community or for content creators.
			</span>

			<div className="hidden sm:block">
				<PopoverAdvance
					contentClassName="!max-w-[224px] h-[464px] !w-full rounded-[12px] p-4"
					triggerText={
						<>
							{listTech.filter((item) => item.value === langSelected)[0].name}
							<ChevronDown className={cn("size-5 text-black dark:text-white")} />
						</>
					}
					buttonClassName="bg-muted dark:bg-white/5 text-black dark:text-white justify-between border max-w-[224px] h-10 rounded-[12px] border-transparent focus-within:border-black focus-within:bg-white dark:focus-within:bg-black dark:focus-within:text-white !text-base !font-medium hover:bg-muted dark:hover:bg-white/5 w-full"
				>
					<span className="text-base font-medium text-gray-500 dark:text-gray-400">Languages</span>
					<div className="flex flex-col w-full h-[400px] overflow-y-scroll">
						{listTech.map((item, index) => (
							<div
								key={index}
								onClick={() => setLangSelected(item.value)}
								className={cn(
									"w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
									item.value === langSelected ? "bg-gray-100 dark:bg-gray-700" : ""
								)}
							>
								{item.name}
								{langSelected === item.value && (
									<CheckIcon className="size-5 text-black dark:text-white" />
								)}
							</div>
						))}
					</div>
				</PopoverAdvance>
			</div>
			<div className="sm:hidden">
				<Button
					className="bg-muted dark:bg-white/5 text-black dark:text-white justify-between border h-10 rounded-[12px] border-transparent focus-within:border-black focus-within:bg-white dark:focus-within:bg-black dark:focus-within:text-white !text-base !font-medium hover:bg-muted dark:hover:bg-white/5 !max-w-[224px] w-full"
					onClick={() => setShowDrawer(true)}
				>
					{listTech.filter((item) => item.value === langSelected)[0].name}
					<ChevronDown className="size-5" />
				</Button>
				<Drawer open={showDrawer} onOpenChange={setShowDrawer}>
					<DrawerContent className="!w-full h-[464px]">
						<DrawerHeader>
							<DrawerTitle className="text-base font-medium text-gray-500 dark:text-gray-400 ">
								Languages
							</DrawerTitle>
						</DrawerHeader>
						<div className="flex flex-col w-full h-[400px] gap-2 px-4 py-4 overflow-y-scroll ">
							{listTech.map((item, index) => (
								<div
									key={index}
									onClick={() => {
										setLangSelected(item.value);
										setShowDrawer(false);
									}}
									className={cn(
										"w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
										item.value === langSelected ? "bg-gray-100 dark:bg-gray-700" : ""
									)}
								>
									{item.name}
									{langSelected === item.value && (
										<CheckIcon className="size-5 text-black dark:text-white" />
									)}
								</div>
							))}
						</div>
					</DrawerContent>
				</Drawer>
			</div>
		</FlexLayout>
	);
};
export const SquadModerate = () => {
	const [value, setValue] = React.useState<string>("all-members");
	const [valueInvi, setValueInvi] = React.useState<string>("invi-all-members");
	const [checked, setChecked] = React.useState<boolean>(false);
	return (
		<FlexLayout direction="col" className="w-full h-full px-4 gap-0 mt-8">
			<FlexLayout
				direction="col"
				className="w-full p-0 border border-border dark:border-white/10 rounded-[12px] gap-0"
			>
				<h3 className="!text-lg font-medium text-black mt-1 dark:text-white h-[46px] px-4 py-2 flex items-center ">
					🔒&nbsp;Moderate Settings
				</h3>
				<Separator className="my-0 border-muted dark:border-white/10" />
				<FlexLayout direction="col" className="w-full gap-4 p-8">
					<FlexLayout direction="col" className="w-full gap-2 mt-4">
						<span className="!text-lg font-semibold text-black dark:text-white">Post content</span>
						<span className="text-[15px] text-gray-500 dark:text-gray-400 ">
							Choose who is allowed to post new content in this Squad.
						</span>
						<RadioGroup defaultValue="all-member" value={value} onValueChange={setValue}>
							<Label htmlFor="all-member" className="flex items-center space-x-2 cursor-pointer">
								<RadioItem value="all-member" currentValue={value} />
								<span className="!text-sm font-medium text-muted-foreground">
									All members (recommended)
								</span>
							</Label>
							<Label htmlFor="moderators" className="flex items-center space-x-2 cursor-pointer">
								<RadioItem value="moderators" currentValue={value} />
								<span className="!text-sm font-medium text-muted-foreground">Only moderators</span>
							</Label>
						</RadioGroup>
					</FlexLayout>
					<FlexLayout direction="col" className="w-full gap-2 mt-4">
						<span className="!text-lg font-semibold text-black dark:text-white">
							Require post approval
						</span>
						<span className="text-[15px] text-gray-500 dark:text-gray-400 ">
							Turn this on to have admins or moderators approve every new post before it's
							published.
						</span>
						<FlexLayout direction="row" className="w-full items-center gap-3">
							<SquareSwitch checked={checked} onCheckedChange={setChecked} />
							<span className="!text-sm !font-semibold text-black dark:text-white">
								{checked ? "On" : "Off"}
							</span>
						</FlexLayout>
					</FlexLayout>
					<FlexLayout direction="col" className="w-full gap-2 mt-4">
						<span className="!text-lg font-semibold text-black dark:text-white">
							Invitation permissions
						</span>
						<span className="text-[15px] text-gray-500 dark:text-gray-400 ">
							Choose who is allowed to invite new members to this Squad.
						</span>
						<RadioGroup
							defaultValue="invi-all-members"
							value={valueInvi}
							onValueChange={setValueInvi}
						>
							<Label
								htmlFor="invi-all-members"
								className="flex items-center space-x-2 cursor-pointer"
							>
								<RadioItem value="invi-all-members" currentValue={valueInvi} />
								<span className="!text-sm font-medium text-muted-foreground">
									All members (recommended)
								</span>
							</Label>
							<Label
								htmlFor="invi-moderators"
								className="flex items-center space-x-2 cursor-pointer"
							>
								<RadioItem value="invi-moderators" currentValue={valueInvi} />
								<span className="!text-sm font-medium text-muted-foreground">Only moderators</span>
							</Label>
						</RadioGroup>
					</FlexLayout>
				</FlexLayout>
			</FlexLayout>
		</FlexLayout>
	);
};

const RadioItem = ({value, currentValue}: {value: string; currentValue: string}) => {
	return (
		<div className="group-hover:bg-muted h-10 w-10 p-2 rounded-[8px] !aspect-square">
			<RadioGroupItem
				value={value}
				id={value}
				className={cn(
					"!size-6 ",
					"border",
					"data-[state=unchecked]:border-gray-300",
					"data-[state=checked]:border-primary data-[state=checked]:bg-primary/10"
				)}
			/>
		</div>
	);
};
