"use client";

import { useQuery } from "@tanstack/react-query";
import { siteDataApi } from "@/lib/services/siteDataApi";

export const siteDataKeys = {
  all: ["siteData"],
};

export function useSiteData(options) {
  return useQuery({
    queryKey: siteDataKeys.all,
    queryFn: async () => {
      return siteDataApi.getAllSiteData();
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
    ...options,
  });
}