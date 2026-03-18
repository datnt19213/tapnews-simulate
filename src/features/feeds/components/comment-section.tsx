import React, { useState } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  ThumbsUp,
  MessageCircle,
  Share2,
  MoreHorizontal,
  ArrowDownNarrowWide,
  ArrowUpNarrowWide,
  LucideZap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import ActionGroup from "./action-group";

interface Comment {
  id: number;
  user: {
    fullName: string;
    username: string;
    avatar: string;
    score?: number;
    role?: string;
  };
  content: string;
  timestamp: string;
  upvotes: number;
  replies?: Comment[];
}

const CommentSection = () => {
  const [sortBy, setSortBy] = useState<string>("newest");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      user: {
        fullName: "Khoa Lê",
        username: "kaelmorgan",
        avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
        score: 960,
      },
      content:
        "as much as i love Golang, its not gonna replace python, unless go and run faster than C, which i dont think will ever happen, Python wont be replaced due to deadsimple syntax and c libraries.",
      timestamp: "11w",
      upvotes: 30,
    },
    {
      id: 2,
      user: {
        fullName: "Alexander Baggett",
        username: "alexanderbaggett",
        avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
        score: 710,
      },
      content:
        "@kaelmorgan If Mojo ever takes off it will replace python for AI because thats literally what its designed for. https://www.modular.com/mojo ... of negative campaigns is...",
      timestamp: "10w",
      upvotes: 0,
    },
    {
      id: 3,
      user: {
        fullName: "Dodi",
        username: "dodibtw",
        avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
        score: 1500,
      },
      content: "different languages, different purposes",
      timestamp: "11w",
      upvotes: 10,
    },
    {
      id: 4,
      user: {
        fullName: "Tilman Krokotsch",
        username: "tilman151",
        avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
        score: 760,
      },
      content:
        "As much as I’d like that to be true from a performance standpoint, statically typed languages will always have one disadvantage over Python. Data is messy and the dynamic nature of Python just doesn’t care. You can have lists with a string, None and a float and Python doesn’t care. You can load JSON without knowing the whole schema, change a key, write it back, and Python doesn’t care. This kind of don’t-care-attitude is what makes data work enjoyable in Python.",
      timestamp: "11w",
      upvotes: 28,
      replies: [
        {
          id: 5,
          user: {
            fullName: "bbqchickenrobot",
            username: "bbqchickenrobot",
            avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
            score: 310,
          },
          content:
            "@tilman151 how about C#’s dynamic type! Very good for this as well.",
          timestamp: "11w",
          upvotes: 0,
        },
        {
          id: 6,
          user: {
            fullName: "bbqchickenrobot",
            username: "bbqchickenrobot",
            avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
            score: 310,
          },
          content:
            "@tilman151 how about C#’s dynamic type! Very good for this as well.",
          timestamp: "11w",
          upvotes: 0,
        },
        {
          id: 7,
          user: {
            fullName: "bbqchickenrobot",
            username: "bbqchickenrobot",
            avatar: "https://avatars.githubusercontent.com/u/8031572?v=4&s=64", // Thay bằng URL avatar thực tế
            score: 310,
          },
          content:
            "@tilman151 how about C#’s dynamic type! Very good for this as well.",
          timestamp: "11w",
          upvotes: 0,
        },
      ],
    },
  ]);

  const CommentItem = ({
    isReply,
    comment,
  }: {
    isReply?: boolean;
    comment: Comment;
  }) => {
    return (
      <div
        className={cn(
          "flex items-start gap-3 hover:!bg-muted-foreground/10 p-4 rounded-[16px]",
          isReply ? "border-0" : "border",
          comment.replies ? "border-0 border-b" : ""
        )}
      >
        <div className="flex-1">
          <div className="flex items-center">
            <Avatar className="w-fit h-fit !rounded-xl">
              <AvatarImage src={comment.user.avatar} className="size-10" />
            </Avatar>
            <div className="flex flex-col pl-4 gap-y-1">
              <div className="flex !items-center gap-x-1 !text-base text-muted-foreground h-6">
                <span className="font-bold shrink truncate text-foreground/75">
                  {comment.user.fullName}
                </span>
                <span className="text-sm">{comment.user.username}</span>
                <span className="!text-sm flex items-center">
                  • {comment.timestamp}
                </span>
              </div>
              <div className="flex w-full items-center gap-x-1 h-5">
                <LucideZap className="!size-4 !text-primary" />
                <span className="text-xs font-extrabold">1K</span>
                {comment.user.role && (
                  <span className="text-xs font-normal text-primary !bg-primary/10 px-1 py-[2px] my-auto rounded">
                    {comment.user.role}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className={cn(isReply ? "ml-14" : "")}>
            <p className="text-foreground mt-2">{comment.content}</p>
            <div className="flex items-center justify-between gap-4 mt-2 text-muted-foreground text-sm">
              <ActionGroup type="comment" />
              <span className="hover:underline">{3} Upvotes</span>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const RenderComment = (comment: Comment) => {
    return (
      <section
        key={comment.id}
        className={cn(
          "comment flex flex-col border rounded-[16px]",
          comment.replies ? "border" : "border-0"
        )}
      >
        <CommentItem comment={comment} isReply={false} />
        {comment.replies && comment.replies.length > 0 && (
          <div className="relative">
            <Separator
              className="absolute top-0 left-9 px-[1px]"
              orientation="vertical"
            />
            {comment.replies.map((reply, index) => (
              <CommentItem key={index} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="comment-section bg-background">
      <div
        className="flex flex-row cursor-pointer items-center mt-6"
        onClick={() =>
          setSortBy((prev) => (prev === "newest" ? "oldest" : "newest"))
        }
      >
        <span>Sort:</span>
        {sortBy !== "newest" ? (
          <Button className="flex items-center ml-1 !bg-transparent text-foreground font-bold text-base !px-0 shadow-none transition-all">
            <span>Newest first </span>
            <ArrowDownNarrowWide className="size-6" />
          </Button>
        ) : (
          <Button className="flex items-center ml-1 !bg-transparent text-foreground font-bold text-base !px-0 shadow-none transition-all">
            <span>Oldest first </span>
            <ArrowUpNarrowWide className="size-6" />
          </Button>
        )}
      </div>
      <div className="mt-6 p-3 rounded-[16px] bg-muted/40 border flex justify-between cursor-pointer hover:!border-foreground/30 transition-all">
        <div className="flex items-center gap-4">
          <Avatar className="rounded-xl size-10">
            <AvatarImage
              src="https://avatars.githubusercontent.com/u/8031572?v=4&s=64"
              className="w-full h-full"
            />
          </Avatar>
          <span className="text-muted-foreground font-light">
            Share your thoughts
          </span>
        </div>
        <div>
          <Button
            variant="outline"
            className="w-full !border-muted-foreground/30 font-bold px-4 hover:text-foreground"
          >
            Post
          </Button>
        </div>
      </div>
      <div className="-mx-4 mb-12 mt-6 flex flex-col gap-4 xs:mx-0">
        {comments.map((comment: Comment) => (
          <RenderComment key={comment.id} {...comment} />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
