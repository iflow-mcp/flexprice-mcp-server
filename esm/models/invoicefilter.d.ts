import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
import { FilterCondition } from "./filtercondition.js";
import { InvoiceStatus } from "./invoicestatus.js";
import { InvoiceType } from "./invoicetype.js";
import { PaymentStatus } from "./paymentstatus.js";
import { SortCondition } from "./sortcondition.js";
import { Status } from "./status.js";
export declare const InvoiceFilterOrder: {
    readonly Asc: "asc";
    readonly Desc: "desc";
};
export type InvoiceFilterOrder = ClosedEnum<typeof InvoiceFilterOrder>;
export declare const InvoiceFilterOrder$zodSchema: z.ZodEnum<{
    asc: "asc";
    desc: "desc";
}>;
export type InvoiceFilter = {
    amount_due_gt?: number | undefined;
    amount_remaining_gt?: number | undefined;
    customer_id?: string | undefined;
    end_time?: string | undefined;
    expand?: string | undefined;
    external_customer_id?: string | undefined;
    filters?: Array<FilterCondition> | undefined;
    invoice_ids?: Array<string> | undefined;
    invoice_status?: Array<InvoiceStatus> | undefined;
    invoice_type?: InvoiceType | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
    order?: InvoiceFilterOrder | undefined;
    payment_status?: Array<PaymentStatus> | undefined;
    period_end_gte?: string | undefined;
    period_end_lte?: string | undefined;
    period_start_gte?: string | undefined;
    period_start_lte?: string | undefined;
    skip_line_items?: boolean | undefined;
    sort?: Array<SortCondition> | undefined;
    start_time?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
};
export declare const InvoiceFilter$zodSchema: z.ZodType<InvoiceFilter>;
//# sourceMappingURL=invoicefilter.d.ts.map