// components/TagList.tsx
import React from 'react';

import Link from 'next/link';

import { Tag } from '@/configs/full_tag_data';
import { cn } from '@/lib/utils';

const groupTagsByLetter = (tags: Tag[]): Record<string, Tag[]> => {
  const grouped: Record<string, Tag[]> = {};

  tags.forEach((tag) => {
    const firstChar = tag.name[0].toLowerCase();
    const letter = /^[a-z]$/.test(firstChar) ? firstChar : "#";

    if (!grouped[letter]) {
      grouped[letter] = [];
    }
    grouped[letter].push(tag);
  });

  for (const key in grouped) {
    grouped[key].sort((a, b) => a.name.localeCompare(b.name));
  }

  return grouped;
};

const TagList = ({
  tags,
  className = "",
}: {
  tags: Tag[];
  className?: string;
}) => {
  const grouped = groupTagsByLetter(tags);

  const sortedLetters = Object.keys(grouped).sort((a, b) => {
    if (a === "#") return -1;
    if (b === "#") return 1;
    return a.localeCompare(b);
  });

  return (
    <div className={cn("columns-[17rem] px-4 sm:px-0", className)}>
      {sortedLetters.map((letter) => (
        <div
          key={letter}
          className="mt-3 flex flex-col items-baseline gap-3 px-4 first:mt-0"
        >
          <p className="flex h-8 items-center font-bold uppercase text-foreground/70 text-[15px]">
            {letter}
          </p>
          {grouped[letter].map((tag) => (
            <Link
              key={tag.slug}
              href={`/tags/${tag.slug}`}
              className="relative text-[15px] text-foreground/70 hover:!text-foreground hover:!bg-muted-foreground/20 bg-muted-foreground/15 flex cursor-pointer flex-row items-center border-none shadow-none transition duration-200 ease-in-out justify-center font-bold px-3 rounded-[10px] !line-clamp-1 py-1.5"
            >
              #{tag.name}
              {tag.isFollowed && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#ce3df3]" />
              )}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default TagList;
