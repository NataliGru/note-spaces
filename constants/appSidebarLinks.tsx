import { JSX } from 'react';
import { LibraryBig, NotepadText, Settings, Star, Trash2 } from 'lucide-react';

import { Links } from '@/settings';
interface AppSidebarLink {
  title: string;
  link: string;
  icon?: JSX.Element;
  isActive?: boolean;
  items?: AppSidebarLink[];
}

export const APP_SIDEBAR_LINKS: AppSidebarLink[] = [
  {
    title: 'Notes',
    link: Links.notes.index,
    icon: <NotepadText className='size-4' />,
  },
  {
    title: 'Collections',
    link: Links.collections.index,
    icon: <LibraryBig className='size-4' />,
  },
  {
    title: 'Favorites',
    link: Links.favorite.index,
    icon: <Star className='size-4' />,
  },
  {
    title: 'Trash',
    link: Links.trash.index,
    icon: <Trash2 className='size-4' />,
  },
  {
    title: 'Settings',
    link: Links.settings.index,
    icon: <Settings className='size-4' />,
  },
];
