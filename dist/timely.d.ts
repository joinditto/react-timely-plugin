import React from 'react';
import type { TimelyWidgetProps } from './types';
/** How long to wait for the booking page's `ready` before offering to open it in a tab. */
export declare const READY_TIMEOUT_MS = 10000;
declare type TimelyProviderProps = {
    children?: React.ReactNode;
};
/** Mount once near the app's root; openPopupWidget draws the booking window through it. */
export declare const TimelyProvider: React.FC<TimelyProviderProps>;
/** Opens the booking window. Does nothing if one is already open. */
export declare const openPopupWidget: (options: TimelyWidgetProps) => void;
/** Closes the booking window, if one is open. */
export declare const closePopupWidget: () => void;
export {};
