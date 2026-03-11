import * as z from "zod";
import { SubscriptionSubscriptionLineItem } from "./subscriptionsubscriptionlineitem.js";
export type DtoMatchedSubscriptionLineItem = {
    end_date?: string | undefined;
    is_active_for_event?: boolean | undefined;
    price_id?: string | undefined;
    start_date?: string | undefined;
    sub_line_item_id?: string | undefined;
    subscription_id?: string | undefined;
    subscription_line_item?: SubscriptionSubscriptionLineItem | undefined;
    timestamp_within_range?: boolean | undefined;
};
export declare const DtoMatchedSubscriptionLineItem$zodSchema: z.ZodType<DtoMatchedSubscriptionLineItem>;
//# sourceMappingURL=dtomatchedsubscriptionlineitem.d.ts.map