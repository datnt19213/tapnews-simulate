"use client";
import React from 'react';

import {
  sampleDataTiltCard,
  TiltCard,
} from '@/components/customs/TiltCard';
import { useIsMobile } from '@/hooks/common';

type CardHoverProps = {
  mode: "vertical" | "horizontal"
}

export const CardHover: React.FC<CardHoverProps> = ({ mode = "vertical" }) => {
  const isMobile = useIsMobile(1020);
  return (
    <TiltCard mode={isMobile ? "vertical" : mode} id={1} data={sampleDataTiltCard.data} />
  )
}
