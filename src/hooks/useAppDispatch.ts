/**
 * Custom Hook: useAppDispatch
 * Typed dispatch hook for Redux actions
 */

import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@/app/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
