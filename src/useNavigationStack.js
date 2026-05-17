import useNavigationContext from './useNavigationContext';

export default function useNavigation() {
  return useNavigationContext().navigationStack;
}
