import { Expand, MapRelativePathsToAbsolute } from '@/types';
import { getLinksFromPaths } from '@/utils';

export const Paths = {
  index: '/',
  workspaces: {
    index: 'workspaces',
    id: {
      index: ':workspaceId',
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
      favorites: {
        index: 'favorites',
      },
      trash: {
        index: 'trash',
      },
    },
  },

  profile: {
    index: 'profile',
  },
  settings: {
    index: 'settings',
  },
} as const;

export const generatePathWithRouteParams = (
  path: string,
  params: Record<string, string>,
): string => {
  return Object.entries(params).reduce((acc, [key, value]) => {
    return acc.replace(`:${key}`, value);
  }, path);
};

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
