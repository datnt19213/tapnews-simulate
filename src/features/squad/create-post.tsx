"use client";
import 'tkeditor/index.css';

import React, {
  Suspense,
  useEffect,
  useRef,
} from 'react';

import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Link,
  Users,
} from 'lucide-react';
import {
  CoreEditor,
  editorGetHtml,
  EditorProvider,
  useEditorRef,
} from 'tkeditor';

import {
  DailyInputComplex,
  FlexLayout,
} from '@/components/customs';
import { ButtonUnderLine } from '@/components/customs/ButtonCustom';
import Image from '@/components/customs/Image';
import PopoverAdvance from '@/components/customs/PopoverAdvance';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import PageContainer from '@/providers/page-container';
import { serializeHtml } from '@udecode/plate-serializer-html';

const ItemSquadList = () => {
	return (
		<FlexLayout className="w-full hover:bg-muted gap-2 items-center rounded-md p-2 cursor-pointer">
			<Image
				src="https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
				className="!min-w-10 !w-10 !h-10 rounded-full"
			/>
			<FlexLayout className="flex-col w-full">
				<span className="font-semibold !text-sm text-black dark:text-white">Python</span>
				<span className="font-semibold !text-xs text-muted-foreground">Python</span>
			</FlexLayout>
			<ChevronRight className="!size-5 text-black dark:text-white" />
		</FlexLayout>
	);
};

const EditorForm = () => {
	const [isPreview, setIsPreview] = React.useState(false);
	const [html, setHtml] = React.useState<any>();
	const editorRef = useRef<any>(null);
	const editor = useEditorRef();
	
	const str = editorGetHtml(editor);
useEffect(() => {
editor && editorRef?.current && console.log(JSON.stringify(serializeHtml(editorRef.current, { nodes: editor.children })));
	
}, [editor, isPreview]);
	return (
		<FlexLayout direction='col' className="w-full bg-muted mt-6 rounded-[32px]">
			<FlexLayout className="w-full h-[53px]">
				<FlexLayout className="w-fit items-center">
					<ButtonUnderLine
						className="!text-sm !shadow-none  h-[30px] !font-normal !text-black dark:text-white"
						onClick={() => setIsPreview(false)}
					>
						Write
					</ButtonUnderLine>
					<ButtonUnderLine
						className="!text-sm  !shadow-none h-[30px] !font-normal !text-black dark:text-white"
						onClick={() => setIsPreview(true)}
					>
						Preview
					</ButtonUnderLine>
				</FlexLayout>
			</FlexLayout>
			{isPreview ? (
				<div dangerouslySetInnerHTML={{__html: html}} />
			) : (
				<CoreEditor editorRef={editorRef} onChange={setHtml} />
			)}
			<FlexLayout className="w-full h-[49px]"></FlexLayout>
		</FlexLayout>
	);
};

const NewPostForm = () => {
	const [showDrawer, setShowDrawer] = React.useState(false);
	return (
		<FlexLayout direction="col" className="w-full p-4 ">
			<PopoverAdvance
				triggerText={
					<FlexLayout className="w-full gap-1">
						<Users size={20} />
						<p className="ml-2 class-name w-full text-left bg-tex-mited">Select Squad</p>
						<ChevronRight
							strokeWidth={1.5}
							className="!size-5 dark:text-white text-black rotate-90 ml-2"
						/>
					</FlexLayout>
				}
				buttonClassName="bg-muted hidden lg:flex w-full dark:bg-black border !h-12 border-border text-black dark:text-black max-w-[280px] hover:bg-white/50 bg-white/50 dark:hover:bg-white/50"
				contentClassName="max-h-[240px] h-[240px] !p-2 overflow-y-scroll [&::-webkit-scrollbar-track]:!bg-transparent"
			>
				{Array.from({length: 10}).map((_, index) => (
					<ItemSquadList key={index} />
				))}
			</PopoverAdvance>
			<Drawer open={showDrawer} onOpenChange={setShowDrawer}>
				<DrawerTrigger asChild>
					<Button className="bg-muted flex lg:hidden w-full border !h-12 border-border text-black dark:text-black !max-w-full hover:bg-white/50  dark:hover:bg-white/50">
						<Users size={20} className="text-black dark:text-white" />
						<p className="ml-2 class-name w-full text-left bg-transparent text-black dark:text-white">
							Select Squad
						</p>
						<ChevronRight
							strokeWidth={1.5}
							className="!size-5 dark:text-white text-black rotate-90 ml-2"
						/>
					</Button>
				</DrawerTrigger>
				<DrawerContent className="min-h-full !rounded-none gap-2 pb-4 ">
					<DrawerHeader className="border-b border-border h-[65px] bg-white z-[2] -mt-8">
						<DrawerTitle className="flex items-center justify-start gap-2">
							<ChevronLeft
								className="!size-5 text-black dark:text-white cursor-pointer"
								onClick={() => setShowDrawer(false)}
							/>
							Choose a Squad
						</DrawerTitle>
					</DrawerHeader>
					<FlexLayout className="w-full flex-col justify-start gap-2 p-4 overflow-y-scroll">
						{Array.from({length: 50}).map((_, index) => (
							<ItemSquadList key={index} />
						))}
					</FlexLayout>
				</DrawerContent>
			</Drawer>
			<FlexLayout className="w-full flex-col gap-6 mt-6">
				<Label
					htmlFor="thumnail-post"
					className=" text-sm cursor-pointer font-semibold bg-muted flex items-center justify-center text-black dark:text-white w-full xs:max-w-[324px] rounded-[32px] !aspect-[2] lg:max-w-[184px]"
				>
					<Camera size={20} className="text-black dark:text-white" /> Thumbnail
					<Input className="hidden" />
				</Label>
				<DailyInputComplex
					placeholder="Name your Squad*"
					id={"squad-name"}
					titleInput={"Name your Squad*"}
				/>
			</FlexLayout>
			{/* <Suspense fallback={<></>}>
				<EditorProvider isFloating isToolbar={false} allowPlugins={[]} >
					<EditorForm />
				</EditorProvider>
			</Suspense> */}
		</FlexLayout>
	);
};
const ShareLinkForm = () => {
		const [showDrawer, setShowDrawer] = React.useState(false);
	return (
		<FlexLayout direction="col" className="w-full p-4 ">
			<PopoverAdvance
				triggerText={
					<FlexLayout className="w-full gap-1">
						<Users size={20} />
						<p className="ml-2 class-name w-full text-left bg-tex-mited">Select Squad</p>
						<ChevronRight
							strokeWidth={1.5}
							className="!size-5 dark:text-white text-black rotate-90 ml-2"
						/>
					</FlexLayout>
				}
				buttonClassName="bg-muted hidden lg:flex w-full dark:bg-black border !h-12 border-border text-black dark:text-black max-w-[280px] hover:bg-white/50 bg-white/50 dark:hover:bg-white/50"
				contentClassName="max-h-[240px] h-[240px] !p-2 overflow-y-scroll [&::-webkit-scrollbar-track]:!bg-transparent"
			>
				{Array.from({length: 10}).map((_, index) => (
					<ItemSquadList key={index} />
				))}
			</PopoverAdvance>
			<Drawer open={showDrawer} onOpenChange={setShowDrawer}>
				<DrawerTrigger asChild>
					<Button className="bg-muted flex lg:hidden w-full border !h-12 border-border text-black dark:text-black !max-w-full hover:bg-white/50  dark:hover:bg-white/50">
						<Users size={20} className="text-black dark:text-white" />
						<p className="ml-2 class-name w-full text-left bg-transparent text-black dark:text-white">
							Select Squad
						</p>
						<ChevronRight
							strokeWidth={1.5}
							className="!size-5 dark:text-white text-black rotate-90 ml-2"
						/>
					</Button>
				</DrawerTrigger>
				<DrawerContent className="min-h-full !rounded-none gap-2 pb-4 ">
					<DrawerHeader className="border-b border-border h-[65px] bg-white z-[2] -mt-8">
						<DrawerTitle className="flex items-center justify-start gap-2">
							<ChevronLeft
								className="!size-5 text-black dark:text-white cursor-pointer"
								onClick={() => setShowDrawer(false)}
							/>
							Choose a Squad
						</DrawerTitle>
					</DrawerHeader>
					<FlexLayout className="w-full flex-col justify-start gap-2 p-4 overflow-y-scroll">
						{Array.from({length: 50}).map((_, index) => (
							<ItemSquadList key={index} />
						))}
					</FlexLayout>
				</DrawerContent>
			</Drawer>
			<FlexLayout className="w-full flex-col gap-6 mt-6">
				<DailyInputComplex
					placeholder="Enter Url*"
					prefixComp={<><Link size={20} className="text-gray-700 dark:text-white/80" /></>}
					classNameContainer='bg-muted'
					id={"squad-name"}
					titleInput={"Name your Squad*"}
				/>
			</FlexLayout>
			{/* <Suspense fallback={<></>}>
				<EditorProvider isFloating isToolbar={false} allowPlugins={[]} >
					<EditorForm />
				</EditorProvider>
			</Suspense> */}
		</FlexLayout>
	);
};

const tabs = [
	{
		label: "New post",
		value: "new-post",
		comp: <NewPostForm />,
	},
	{
		label: "Share a link",
		value: "share-link",
		comp: <ShareLinkForm />,
	},
];
export const CreatePost = () => {
	const [currentTab, setCurrentTab] = React.useState(tabs[0].value);

	return (
		<PageContainer className="w-full !pt-0 md:!pt-16 max-w-[678px] min-h-screen mx-auto border-l border-r border-border pb-4">
			<Tabs
				defaultValue={tabs[0].value}
				value={currentTab}
				onValueChange={setCurrentTab}
				className="w-full "
			>
				<TabsList className="w-full border-b border-border p-0 border-t-0 flex items-center justify-start overflow-visible border-l-0 border-r-0 bg-transparent rounded-none h-10">
					{tabs.map((tab) => (
						<TabsTrigger key={tab.value} value={tab.value} asChild>
							<ButtonUnderLine
								activeClassName="!bottom-0"
								className="max-w-fit !shadow-none font-semibold text-[15px] "
								active={currentTab === tab.value}
							>
								{tab.label}
							</ButtonUnderLine>
						</TabsTrigger>
					))}
				</TabsList>
				{tabs.map((tab) => (
					<TabsContent key={tab.value} value={tab.value}>
						{tab.comp}
					</TabsContent>
				))}
			</Tabs>
		</PageContainer>
	);
};
