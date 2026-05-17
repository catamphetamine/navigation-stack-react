// eslint-disable-next-line import/no-extraneous-dependencies
import { useContext } from 'react';

import NavigationContext from './NavigationContext';

export default function useNavigationContext() {
  const navigationContext = useContext(NavigationContext);
  if (!navigationContext) {
    throw new Error('Must be called inside `<WithNavigation/>`');
  }
  return navigationContext;
}
