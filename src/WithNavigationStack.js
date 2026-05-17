// eslint-disable-next-line import/no-extraneous-dependencies
import NavigationStack from 'navigation-stack';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  createElement,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import NavigationContext from './NavigationContext';
import onLocationChangeHandler from './onLocationChange';

export default function NavigationStackComponent({
  environment,
  initialLocation,
  basePath,
  onBeforeLocationChange,
  manageScrollPosition,
  scrollPositionSetter,
  children,
}) {
  // Contains a `NavigationStack` instance.
  const navigationStackRef = useRef();

  const [location, setLocation] = useState();

  // Contains "on location change" handler execution state.
  // When location changes, the state becomes `{ cancelled: undefined }`.
  // Then, the new location starts "loading", after which the state becomes `{ cancelled: undefined }`.
  // If the location changes while it's "loading", the state of the previous location
  // (the one that was being loaded) becomes `{ cancelled: true }`.
  const onLocationChangeHandlerExecutionStateRef = useRef();

  // Creates and initializes a `NavigationStack` instance on mount.
  useEffect(() => {
    const navigationStack = new NavigationStack(environment, {
      basePath,
      manageScrollPosition,
      scrollPositionSetter,
    });

    navigationStack.subscribe((newLocation) => {
      onLocationChangeHandler(newLocation, {
        onBeforeLocationChange,
        getExecutionState: () => {
          return onLocationChangeHandlerExecutionStateRef.current;
        },
        setExecutionState: (executionState) => {
          onLocationChangeHandlerExecutionStateRef.current = executionState;
        },
        setLocation,
        navigationStack,
      });
    });

    navigationStack.init(initialLocation);

    navigationStackRef.current = navigationStack;

    // Stops `NavigationStack` on unmount.
    return () => {
      navigationStackRef.current.stop();
      navigationStackRef.current = undefined;
    };
  }, []);

  // This variable is only used to check if the `location` value has changed or not.
  const prevLocationRef = useRef();
  // When a different `location` has renderd, call `navigationStack.locationRendered()`.
  useLayoutEffect(() => {
    // React calls effects multiple times even when the dependency hasn't changed.
    // For example, it does that in "strict" mode.
    // Because of that, a separate "did change" check is required.
    if (location === prevLocationRef.current) {
      return;
    }
    prevLocationRef.current = location;

    // This isn't possible because for `setLocation()` to be called,
    // `navigationStack.subscribe()` listener has to be triggered,
    // and that could only happen after `navigationStack` is created.
    if (!navigationStackRef.current) {
      throw new Error(
        'Unexpected location change before `NavigationStack` is created',
      );
    }

    navigationStackRef.current.locationRendered(location);
  }, []);

  // This is the "context" that is available down the React element tree.
  const navigationContextValue = useMemo(() => {
    return {
      navigationStack: navigationStackRef.current,
      location,
    };
  }, [navigationStackRef.current, location]);

  // Until `NavigationStack` has been initialized, don't render anything.
  if (!navigationStackRef.current) {
    return null;
  }

  // Render React element tree.
  return createElement(
    NavigationContext.Provider,
    { value: navigationContextValue },
    children,
  );
}
