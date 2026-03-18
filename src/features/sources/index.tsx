"use client";
import React, { Suspense } from 'react';

import {
  Globe,
  House,
  Plus,
} from 'lucide-react';

import { FlexLayout } from '@/components/customs';
import { BreadcrumbList } from '@/components/customs/Breadcrumb';
import { Button } from '@/components/ui/button';
import { sources } from '@/configs/common';
import { cn } from '@/lib/utils';
import PageContainer from '@/providers/page-container';
import { useSubmitLinkModalStore } from '@/store/state/submit-link-modal';

import { SubmitLinkDialog } from '../common/components/submit-link-dialog';
import Table from './components/table';

const breadcrumbItems = [
  { label: <House className="size-5" />, href: "/" },
  {
    label: (
      <div className="flex items-center font-bold">
        <Globe className="mr-1 size-5" /> Sources
      </div>
    ),
    href: "/sources",
    isCurrent: true,
  },
];
const Sources = () => {
    const {isOpen, setIsOpen} = useSubmitLinkModalStore();
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContainer className="pt-35 sm:p-4 md:px-10 md:py-5 md:pt-21 sm:pt-15 flex flex-col gap-4 gap-y-0">
        <div className="flex justify-between ">
          <FlexLayout
            align="center"
            justify="start"
            className="hidden h-10 gap-0.5 items-center px-1.5 md:flex"
          >
            <BreadcrumbList items={breadcrumbItems} />
          </FlexLayout>
          <Button onClick={() => setIsOpen(!isOpen)} className="bg-transparent hover:bg-muted hover:shadow-down-dark-strong text-foreground border-foreground text-[15px] inline-flex cursor-pointer flex-row items-center border shadow-none transition duration-200 ease-in-out justify-center font-bold h-10 px-5 rounded-[12px] mb-6 ml-4 sm:ml-0 md:float-right">
            <Plus strokeWidth={1.2} className="size-7 text-base mr-1 -ml-2" />
            Suggest new source
          </Button>
        </div>
        <FlexLayout
          direction="row"
          justify="center"
          className={cn(
            "grid auto-rows-fr grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4"
          )}
        >
          <Table
            title="Trending sources"
            items={sources.map((tag) => ({...tag, slug: tag.slug + "1"}))}
            className="sm:col-span-1 border-0 border-t rounded-none"
          />
          <Table
            title="Popular sources"
            items={sources.map((tag) => ({...tag, slug: tag.slug + "3"}))}
            className="sm:col-span-1 border-0 border-t rounded-none"
          />
          <Table
            title="Recently added sources"
            items={sources.map((tag) => ({...tag, slug: tag.slug + "4"}))}
            className="sm:col-span-1 min-[1360px]:col-span-1 border-0 border-t rounded-none"
          />
          <Table
            title="Top video sources"
            items={sources.map((tag) => ({...tag, slug: tag.slug + "7"}))}
            className="sm:col-span-1 min-[1360px]:col-span-1 border-0 border-t rounded-none"
          />
        </FlexLayout>
        <SubmitLinkDialog />
      </PageContainer>
    </Suspense>
  );
};

export default Sources;
