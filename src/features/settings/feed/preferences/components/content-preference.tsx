import React from "react";

import { FlexLayout } from "@/components/customs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import ContentSection from "@/features/settings/components/content-section";

const categories = [
  {
    title: "Community picks",
    description:
      "Posts submitted by daily.dev community members from across the web.",
  },
  {
    title: "Comparisons",
    description:
      "Posts comparing libraries or tools to help you make decisions.",
  },
  {
    title: "Listicles",
    description:
      "Posts in list format compiling third-party elements for theme overviews.",
  },
  {
    title: "Memes",
    description:
      "Funny images, videos, or phrases reflecting cultural trends and entertainment.",
  },
  {
    title: "News",
    description:
      "Reports on tech industry events and breakthroughs, keeping you updated.",
  },
  {
    title: "Opinions",
    description:
      "Posts expressing personal views or predictions on various topics.",
  },
  {
    title: "Releases",
    description:
      "Announcements of new versions or features of products or tools.",
  },
  {
    title: "Squads",
    description: "Developer-created posts from various Squads on the platform.",
  },
  {
    title: "Stories",
    description:
      "Evergreen posts offering detailed insights and viewpoints on various topics.",
  },
  {
    title: "Tutorials",
    description:
      "Step-by-step guides to learn and teach specific skills or topics.",
  },
];

export const ContentPreference = () => {
  return (
    <FlexLayout direction="col" className="w-full gap-4">
      <ContentSection
        header="Content types"
        description="Select the types of content you want to include in your feed."
      >
        <FlexLayout direction="col" className="w-full gap-2 mt-4">
          <Label
            htmlFor="videos"
            className="cursor-pointer group w-fit text-sm font-medium text-black dark:text-white"
          >
            <Checkbox
              id="videos"
              className="min-w-5 h-5 border-border accent-primary-foreground group-hover:!bg-primary"
            />{" "}
            <span>Videos</span>
          </Label>
          <Label
            htmlFor="articles"
            className="cursor-pointer group w-fit text-sm font-medium text-black dark:text-white"
          >
            <Checkbox
              id="articles"
              className="min-w-5 h-5 border-border accent-primary-foreground group-hover:!bg-primary"
            />{" "}
            <span>Articles</span>
          </Label>
        </FlexLayout>
      </ContentSection>

      <ContentSection
        header="Categories"
        description="Pick the categories of content you'd like to see in your feed."
      >
        <FlexLayout direction="col" className="w-full gap-2 mt-4">
          {categories.map((category, index) => (
            <Label
              key={index}
              htmlFor={category.title.trim().toLowerCase()}
              className="cursor-pointer group w-fit flex items-start text-sm font-medium text-black dark:text-white"
            >
              <Checkbox
                id={category.title.trim().toLowerCase()}
                className="min-w-5 h-5 border-border accent-primary-foreground group-hover:!bg-primary"
              />
              <FlexLayout direction="col" className="gap-1">
                <span>{category.title}</span>
                <span className="text-muted-foreground">
                  {category.description}
                </span>
              </FlexLayout>
            </Label>
          ))}
        </FlexLayout>
      </ContentSection>
    </FlexLayout>
  );
};
