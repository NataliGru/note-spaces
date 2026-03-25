import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

import { flattenItems, getActiveLink } from '@/utils';

export const useActiveSidebarItems = <
  T extends {
    link: string;
    items?: T[];
  },
>(
  items: T[],
) => {
  const pathname = usePathname();

  return useMemo(() => {
    // Flatten all items to find best match
    const flatItems = flattenItems(items);

    const activeLink = getActiveLink(pathname, flatItems);

    /**
     * Recursively mark active items
     */
    const markActive = (items: T[]): (T & { isActive: boolean })[] => {
      return items.map((item) => {
        const isSelfActive = item.link === activeLink;

        const children = item.items ? markActive(item.items) : undefined;

        // Parent becomes active if any child is active
        const isChildActive =
          children?.some((child) => child.isActive) ?? false;

        return {
          ...item,
          isActive: isSelfActive || isChildActive,
          ...(children ? { items: children } : {}),
        };
      });
    };

    return markActive(items);
  }, [items, pathname]);
};
