import * as z from "zod";
import { CommitmentInfo } from "./commitmentinfo.js";
export type DtoCreateInvoiceLineItemRequest = {
    amount: string;
    commitment_info?: CommitmentInfo | undefined;
    display_name?: string | undefined;
    entity_id?: string | undefined;
    entity_type?: string | undefined;
    invoice_level_discount?: string | undefined;
    line_item_discount?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    meter_display_name?: string | undefined;
    meter_id?: string | undefined;
    period_end?: string | undefined;
    period_start?: string | undefined;
    plan_display_name?: string | undefined;
    plan_id?: string | undefined;
    prepaid_credits_applied?: string | undefined;
    price_id?: string | undefined;
    price_type?: string | undefined;
    price_unit?: string | undefined;
    price_unit_amount?: string | undefined;
    quantity: string;
};
export declare const DtoCreateInvoiceLineItemRequest$zodSchema: z.ZodType<DtoCreateInvoiceLineItemRequest>;
//# sourceMappingURL=dtocreateinvoicelineitemrequest.d.ts.map