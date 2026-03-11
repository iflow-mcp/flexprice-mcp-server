import * as z from "zod";
import { AddonType } from "./addontype.js";
import { DtoEntitlementResponse } from "./dtoentitlementresponse.js";
import { DtoPriceResponse } from "./dtopriceresponse.js";
import { Status } from "./status.js";
export type DtoAddonResponse = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    description?: string | undefined;
    entitlements?: Array<DtoEntitlementResponse> | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: any;
    } | undefined;
    name?: string | undefined;
    prices?: Array<DtoPriceResponse> | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    type?: AddonType | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoAddonResponse$zodSchema: z.ZodType<DtoAddonResponse>;
//# sourceMappingURL=dtoaddonresponse.d.ts.map