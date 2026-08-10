"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface PageTitleContextType {
  pageTitle: string | null;
  setPageTitle: (title: string | null) => void;
}

const PageTitleContext = createContext<PageTitleContextType>({
  pageTitle: null,
  setPageTitle: () => {},
});

export function PageTitleProvider({ children }: { children: React.ReactNode }) {
  const [pageTitle, setPageTitle] = useState<string | null>(null);

  return (
    <PageTitleContext.Provider value={{ pageTitle, setPageTitle }}>
      {children}
    </PageTitleContext.Provider>
  );
}

export function usePageTitle(title?: string | null) {
  const { pageTitle, setPageTitle } = useContext(PageTitleContext);

  useEffect(() => {
    if (title !== undefined && title !== null && title.trim() !== "") {
      setPageTitle(title);
    }
    return () => {
      if (title !== undefined) {
        setPageTitle(null);
      }
    };
  }, [title, setPageTitle]);

  return { pageTitle, setPageTitle };
}
