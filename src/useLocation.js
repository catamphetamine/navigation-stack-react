import useNavigationContext from './useNavigationContext';

export default function useLocation() {
  return useNavigationContext().location;
}
