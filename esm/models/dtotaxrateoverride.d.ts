import * as z from "zod";
export type DtoTaxRateOverride = {
    auto_apply?: boolean | undefined;
    currency: string;
    metadata?: {
        [k: string]: string;
    } | undefined;
    priority?: number | undefined;
    tax_rate_code: string;
};
export declare const DtoTaxRateOverride$zodSchema: z.ZodType<DtoTaxRateOverride>;
//# sourceMappingURL=dtotaxrateoverride.d.ts.map