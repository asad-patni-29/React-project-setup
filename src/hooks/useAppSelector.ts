/**
 * Custom Hook: useAppSelector
 * Typed selector hook for Redux state
 */

import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';

export const useAppSelector = <TSelected = unknown>(
  selector: (state: RootState) => TSelected
): TSelected => {
  return useSelector(selector);
};
