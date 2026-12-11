"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@/lib/analytics";

export function QrLandingTracker() {
  const ref = (useSearchParams().get("ref") || "").replace(/[^a-z0-9-_]/gi, "").slice(0, 80);
  useEffect(() => { track({ name: "qr_landing", params: { event: ref || undefined } }); }, [ref]);
  return null;
}
