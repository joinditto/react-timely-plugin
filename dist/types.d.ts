declare type Optional<T extends object> = {
    [P in keyof T]?: T[P];
};
/** The booking page fills these in from the page the visitor is on; override only when needed. */
export declare type Embed = Optional<{
    embed_domain: string;
    embed_path: string;
    embed_type: 'popup' | 'inline';
}>;
export declare type Product = 'Health' | 'Term';
/**
 * Kept so 1.x callers still compile. Only `product` is used: a name, phone or email in the URL
 * would reach CDN logs and every tracking script on the booking page, so they are never sent.
 */
export declare type Prefill = Optional<{
    name: string;
    email: string;
    phone: string;
    product: string;
    query: string;
    date: Date;
}>;
export declare type Utm = Optional<{
    utm_campaign: string;
    utm_source: string;
    utm_medium: string;
    utm_content: string;
    utm_term: string;
    ref: string;
    referral_url: string;
    referral_code: string;
    gclid: string;
    gbraid: string;
    wbraid: string;
    dclid: string;
    msclkid: string;
    fbclid: string;
    ttclid: string;
    li_fat_id: string;
    ScCid: string;
    [key: string]: string;
}>;
export declare type IframeTitle = string;
export interface TimelyWidgetProps {
    /** The booking page, e.g. https://joinditto.in/tools/book-a-call/?origin_cta=dwa-help */
    url: string;
    /** Chooses the product up front. Anything other than Health or Term is left out. */
    product?: Product;
    /** @deprecated Only `prefill.product` is read; pass `product` instead. */
    prefill?: Prefill;
    /** Raw values; they are encoded for you. Ditto's own apps should send none. */
    utm?: Utm;
    iframeTitle?: IframeTitle;
    embed?: Embed;
    /** Runs once the window has closed, however it was closed. */
    onClose?: () => void;
}
export {};
