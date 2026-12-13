"use client";

import { SectionTag } from "@/components/section-tag";
import { Switch } from "@/components/switch";
import { useState } from "react";

export function Products () {
  const [engineeringMode, setEngineeringMode] = useState<boolean>(true)
  
  return (
    <>
      <SectionTag label={"Products I've built"} />
    </>
  )
}