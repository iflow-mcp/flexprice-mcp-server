import * as z from "zod";
import { DtoAggregatedEntitlement } from "./dtoaggregatedentitlement.js";
import { DtoEntitlementSource } from "./dtoentitlementsource.js";
import { DtoFeatureResponse } from "./dtofeatureresponse.js";
export type DtoAggregatedFeature = {
    entitlement?: DtoAggregatedEntitlement | undefined;
    feature?: DtoFeatureResponse | undefined;
    sources?: Array<DtoEntitlementSource> | undefined;
};
export declare const DtoAggregatedFeature$zodSchema: z.ZodType<DtoAggregatedFeature>;
//# sourceMappingURL=dtoaggregatedfeature.d.ts.map