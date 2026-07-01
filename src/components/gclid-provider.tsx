"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  GCLID_STORAGE_KEY,
  appendGclid,
  readGclidFromSearch,
} from "@/lib/tracking";

type GclidContextValue = {
  gclid: string | null;
  withGclid: (url: string) => string;
};

const GclidContext = createContext<GclidContextValue>({
  gclid: null,
  withGclid: (url) => url,
});

export function GclidProvider({ children }: { children: React.ReactNode }) {
  const [gclid, setGclid] = useState<string | null>(null);

  useEffect(() => {
    const fromUrl = readGclidFromSearch(window.location.search);
    if (fromUrl) {
      try {
        window.localStorage.setItem(GCLID_STORAGE_KEY, fromUrl);
      } catch {
        /* ignore */
      }
      setGclid(fromUrl);
      return;
    }

    try {
      const stored = window.localStorage.getItem(GCLID_STORAGE_KEY);
      if (stored) setGclid(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<GclidContextValue>(
    () => ({
      gclid,
      withGclid: (url: string) => appendGclid(url, gclid),
    }),
    [gclid]
  );

  return (
    <GclidContext.Provider value={value}>{children}</GclidContext.Provider>
  );
}

export function useGclid() {
  return useContext(GclidContext);
}
