import * as z from "zod";
import { DtoCreditGrantResponse } from "./dtocreditgrantresponse.js";
import { DtoEntitlementResponse } from "./dtoentitlementresponse.js";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { Status } from "./status.js";
export type DtoPlanResponse = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    credit_grants?: Array<DtoCreditGrantResponse> | undefined;
    description?: string | undefined;
    display_order?: number | undefined;
    entitlements?: Array<DtoEntitlementResponse> | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    prices?: Array<DtoPriceResponse> | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoPlanResponse$zodSchema: z.ZodType<DtoPlanResponse>;
//# sourceMappingURL=dtoplanresponse.d.ts.map