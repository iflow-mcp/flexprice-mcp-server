import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const FeatureType: {
    readonly Metered: "metered";
    readonly Boolean: "boolean";
    readonly Static: "static";
};
export type FeatureType = ClosedEnum<typeof FeatureType>;
export declare const FeatureType$zodSchema: z.ZodEnum<{
    boolean: "boolean";
    metered: "metered";
    static: "static";
}>;
//# sourceMappingURL=featuretype.d.ts.map