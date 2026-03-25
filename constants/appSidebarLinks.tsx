import { LibraryBig, NotepadText, Settings, Star, Trash2 } from 'lucide-react';

import { Links } from '@/settings';

export const APP_SIDEBAR_LINKS = [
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
] as const;
