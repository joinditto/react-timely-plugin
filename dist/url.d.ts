import type { TimelyWidgetProps } from './types';
export declare const ID_PLACEHOLDER = ":id";
/** The path, without its query or hash, with every ID-like segment replaced by `:id`. */
export declare const scrubPath: (path: string) => string;
declare type PageLocation = Pick<Location, 'host' | 'pathname' | 'href'>;
/** The booking page's address, with the app's page, product and any `utm` values added. */
export declare const buildBookingUrl: (options: TimelyWidgetProps, page: PageLocation) => URL;
export {};
