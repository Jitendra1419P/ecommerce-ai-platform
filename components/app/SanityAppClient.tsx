"use client";

import React from "react";
import { SanityApp } from "@sanity/sdk-react";

interface SanityAppClientProps {
  config: Parameters<typeof SanityApp>[0]["config"];
  children: React.ReactNode;
}

export default function SanityAppClient({ config, children }: SanityAppClientProps) {
  return <SanityApp config={config} fallback={<div>Loading...</div>}>
    {children}
  </SanityApp>;
}
