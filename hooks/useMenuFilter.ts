"use client";

import { useMemo } from "react";

export function useMenuFilter(
  data: any[],
  active: string,
  search: string,
  flavour: string
) {
  return useMemo(() => {
    return data.filter((item) => {
      const itemCategory = item.category?.toLowerCase();
      const activeCategory = active?.toLowerCase();

      const matchCategory =
        active === "All" || itemCategory === activeCategory;

      const matchSearch =
        item.name.toLowerCase().includes(search.toLowerCase());

      const matchFlavour =
        flavour === "All" ||
        item.flavour?.toLowerCase() === flavour.toLowerCase();

      return matchCategory && matchSearch && matchFlavour;
    });
  }, [data, active, search, flavour]);
}