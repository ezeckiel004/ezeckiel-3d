"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { hrefFor, storageKey } from "@/lib/i18n";

/** Sends a returning French reader from "/" to "/fr" when they picked French before. */
export default function LangRedirect() {
  const router = useRouter();

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch {
      saved = null;
    }
    if (saved === "fr") {
      router.replace(hrefFor.fr);
    }
  }, [router]);

  return null;
}
