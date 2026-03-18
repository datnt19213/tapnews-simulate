"use client";

import Image from "@/components/customs/Image";
import { Button } from "@/components/ui/button";
import { Camera, X } from "lucide-react";
import React, { useRef, useState } from "react";
import ContentSection from "../../components/content-section";
import { Input } from "@/components/ui/input";

const AvatarUpload = () => {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    "https://avatars.githubusercontent.com/u/10708982?v=4"
  );
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setCoverPreview(preview);
    }
  };

  const removeCover = () => {
    setCoverPreview(null);
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  const triggerAvatarInput = () => {
    avatarInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setAvatarPreview(reader.result);
        }
      };
      reader.readAsDataURL(file); // convert file -> base64 URL
    }
  };

  const removeAvatar = () => {
    setAvatarPreview(null);
    if (avatarInputRef.current) {
      avatarInputRef.current.value = ""; // reset input file
    }
  };

  const triggerCoverInput = () => {
    coverInputRef.current?.click();
  };
  console.log(avatarPreview);

  return (
    <ContentSection
      header="Profile Picture"
      description="Upload a picture to make your profile stand out and let people recognize your comments and contributions easily!"
    >
      <div className="relative mt-6 flex">
        {/* Cover image upload */}
        <div className="absolute left-0 top-0 flex w-full max-w-[19.25rem]">
          <div className="w-full">
            <Button
              type="button"
              onClick={triggerCoverInput}
              variant="ghost"
              className="group relative flex items-center justify-center overflow-hidden border w-full h-24 rounded-[26px] bg-muted hover:bg-foreground/15 hover:text-foreground cursor-pointer"
            >
              <input
                id="cover_file"
                ref={coverInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={handleCoverChange}
              />
              {coverPreview ? (
                <>
                  <Image
                    src={coverPreview}
                    alt="cover"
                    className="absolute w-full h-full object-cover rounded-[26px]"
                  />
                  <Button
                    type="button"
                    onClick={removeCover}
                    className="absolute top-2 right-2 z-10 p-1 h-6 w-6 rounded-full bg-foreground text-background"
                  >
                    <X className="size-4" />
                  </Button>
                </>
              ) : (
                <span className="absolute mouse:group-hover:block">
                  <span className="ml-26 mr-3 flex flex-wrap items-center justify-center h-8">
                    <Camera className="size-8" />
                    <span className="ml-1.5 font-bold text-[15px] h-5">
                      Upload cover image
                    </span>
                  </span>
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="relative z-1 flex w-min">
          <Button
            type="button"
            onClick={triggerAvatarInput}
            className="!p-0 group relative flex items-center -ml-0.5 !shadow-none justify-center overflow-hidden border-4 border-white dark:border-background w-24 h-24 rounded-[26px] bg-muted hover:bg-foreground/15"
          >
            <input
              id="avatar_file"
              ref={avatarInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={handleAvatarChange}
            />
            {avatarPreview && (
              <Image
                src={avatarPreview}
                key={avatarPreview.slice(-8).padStart(8, "0")}
                alt="avatar"
                className="h-full w-full object-cover mouse:group-hover:opacity-100"
              />
            )}

            <span className="hidden absolute mouse:group-hover:!block !z-50">
              <Camera className="size-8" />
            </span>
          </Button>
          {avatarPreview && (
            <Button
              type="button"
              onClick={removeAvatar}
              className="inline-flex cursor-pointer flex-row
        items-center transition duration-200 ease-in-out justify-center font-bold h-8 w-8 !p-0 rounded-[10px] absolute -right-2 -top-4 !bg-foreground text-background hover:shadow-down-dark-strong"
            >
              <X className="size-6" />
            </Button>
          )}
        </div>
      </div>
    </ContentSection>
  );
};

export default AvatarUpload;
