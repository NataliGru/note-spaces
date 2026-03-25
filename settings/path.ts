import { Expand, MapRelativePathsToAbsolute } from '@/types';
import { getLinksFromPaths } from '@/utils';

export const Paths = {
  index: '/',
  notes: {
    index: 'notes',
    id: {
      index: ':noteId',
    },
  },
  collections: {
    index: 'collections',
    id: {
      index: ':collectionId',
    },
  },
  favorite: {
    index: 'favorite',
    id: {
      index: ':noteId',
    },
  },
  profile: {
    index: 'profile',
  },
  trash: {
    index: 'trash',
  },
  settings: {
    index: 'settings',
  },
} as const;

export type RelativePathsType = typeof Paths;
export type AbsolutePathsType = Expand<
  MapRelativePathsToAbsolute<RelativePathsType>
>;

type GetAppPathsUnion<T> = {
  [Prop in keyof T]: T[Prop] extends string
    ? T[Prop]
    : GetAppPathsUnion<T[Prop]>;
}[keyof T];

export type AppPathsUnion = Expand<GetAppPathsUnion<AbsolutePathsType>>;
export const Links: AbsolutePathsType = getLinksFromPaths(Paths, '');
