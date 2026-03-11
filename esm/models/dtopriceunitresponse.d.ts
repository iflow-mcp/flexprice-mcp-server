import * as z from "zod";
import { Status } from "./status.js";
export type DtoPriceUnitResponse = {
    base_currency?: string | undefined;
    code?: string | undefined;
    conversion_rate?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    status?: Status | undefined;
    symbol?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoPriceUnitResponse$zodSchema: z.ZodType<DtoPriceUnitResponse>;
//# sourceMappingURL=dtopriceunitresponse.d.ts.map