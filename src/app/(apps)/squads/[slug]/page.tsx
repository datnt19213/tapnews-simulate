import React from "react";

import { SquadDetail } from "@/features/squad/squad-detail";

const page = async ({ params }: any) => {
  const slug = await params.slug;
  return params && <SquadDetail slug={slug} />;
};

export default page;
