import { JSX } from 'react';
import { LibraryBig, NotepadText, Settings, Star, Trash2 } from 'lucide-react';

import { generatePathWithRouteParams, Links } from '@/settings';
interface AppSidebarLink {
  title: string;
  link: string;
  icon?: JSX.Element;
  isActive?: boolean;
  items?: AppSidebarLink[];
}

export const generateAppSidebarLinks = (
  workspaceId: string,
): AppSidebarLink[] => {
  return [
    {
      title: 'Notes',
      link: generatePathWithRouteParams(Links.workspaces.id.notes.index, {
        workspaceId,
      }),
      icon: <NotepadText className='size-4' />,
    },
    {
      title: 'Collections',
      link: generatePathWithRouteParams(Links.workspaces.id.collections.index, {
        workspaceId,
      }),
      icon: <LibraryBig className='size-4' />,
    },
    {
      title: 'Favorites',
      link: generatePathWithRouteParams(Links.workspaces.id.favorites.index, {
        workspaceId,
      }),
      icon: <Star className='size-4' />,
    },
    {
      title: 'Trash',
      link: generatePathWithRouteParams(Links.workspaces.id.trash.index, {
        workspaceId,
      }),

      icon: <Trash2 className='size-4' />,
    },
    {
      title: 'Settings',
      link: Links.settings.index,
      icon: <Settings className='size-4' />,
    },
  ];
};
