import * as z from "zod";
import { Status } from "./status.js";
/**
 * Customer response object containing all customer information
 */
export type DtoCustomerResponse = {
    address_city?: string | undefined;
    address_country?: string | undefined;
    address_line1?: string | undefined;
    address_line2?: string | undefined;
    address_postal_code?: string | undefined;
    address_state?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    email?: string | undefined;
    environment_id?: string | undefined;
    external_id?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    parent_customer?: DtoCustomerResponse | undefined;
    parent_customer_id?: string | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoCustomerResponse$zodSchema: z.ZodType<DtoCustomerResponse>;
//# sourceMappingURL=dtocustomerresponse.d.ts.map