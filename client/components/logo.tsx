"use client"

import { cn } from "@/lib/utils";
import Image from "next/image";

export const Logo = ({ className, ...props }: React.ComponentProps<"img">) => {
  return (
    <Image
      alt="logo"
      width = "50"
      height = "50"
      src="/justino-logo.png"
    />
  );
};
