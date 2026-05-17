// eslint-disable-next-line import/no-extraneous-dependencies
import type * as React from 'react';

import type { WithComponentProperty } from './as.d.js';

import type {
  Constructor,
  // DataStorageValue,
  Environment,
  InputLocation,
  Location,
  NavigationStack,
  NavigationStackOptions,
} from 'navigation-stack';

export type {
  Environment,
  Location,
  NavigationStack
} from 'navigation-stack';

type WithNavigationStackComponentType = <ScrollableContainer, Anchor>(
  props: WithNavigationStackProps<ScrollableContainer, Anchor>,
) => React.ReactNode;

export const WithNavigationStack: WithNavigationStackComponentType;

interface WithNavigationStackProps<ScrollableContainer, Anchor>
  extends NavigationStackOptions<ScrollableContainer, Anchor> {
  environment: Constructor<Environment<ScrollableContainer, Anchor>>;
  initialLocation?: InputLocation;
  onBeforeLocationChange?: (
    location: Location,
    prevLocation: Location | undefined,
  ) => void | Promise<void>;
  children?: React.ReactNode;
}

type ScrollableContainerComponentType = <Component extends React.ElementType>(
  props: ScrollableContainerProps<Component>,
) => React.ReactNode;

export const ScrollableContainer: ScrollableContainerComponentType;

type ScrollableContainerProps<
  Component extends React.ElementType
> = WithComponentProperty<
	Component,
	ScrollableContainerPropsWithoutComponentProperty
>;

interface ScrollableContainerPropsWithoutComponentProperty {
  scrollableContainerKey: string;
}

export function useNavigationStack(): NavigationStack;

export function useLocation(): Location;

// export function useLocationData<
//   Key extends string = string,
//   Value extends DataStorageValue = DataStorageValue,
// >(): LocationData<Key, Value>;
//
// export interface LocationData<
//   Key extends string = string,
//   Value extends DataStorageValue = DataStorageValue,
// > {
//   get(key: Key): Value | undefined;
//
//   set(key: Key, value: Value | undefined): void;
// }
