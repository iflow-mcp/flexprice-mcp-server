import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const ProrationBehavior: {
    readonly CreateProrations: "create_prorations";
    readonly None: "none";
};
export type ProrationBehavior = ClosedEnum<typeof ProrationBehavior>;
export declare const ProrationBehavior$zodSchema: z.ZodEnum<{
    none: "none";
    create_prorations: "create_prorations";
}>;
//# sourceMappingURL=prorationbehavior.d.ts.map