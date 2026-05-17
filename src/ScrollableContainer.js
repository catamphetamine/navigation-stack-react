import { createElement, useEffect, useRef } from 'react';

import useNavigationStack from './useNavigationStack';

export default function ScrollableContainer({
  containerKey,
  component,
  shouldChangeScrollPositionOnLocationChange,
  ...rest
}) {
  const navigationStack = useNavigationStack();

  const ref = useRef();

  useEffect(() => {
    return navigationStack.addScrollableContainer(containerKey, ref.current, {
      shouldChangeScrollPositionOnLocationChange,
    });
  }, [containerKey, shouldChangeScrollPositionOnLocationChange]);

  return createElement(component, { ref, ...rest });
}
