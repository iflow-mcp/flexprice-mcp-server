import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const GroupEntityType: {
    readonly Price: "price";
    readonly Feature: "feature";
};
export type GroupEntityType = ClosedEnum<typeof GroupEntityType>;
export declare const GroupEntityType$zodSchema: z.ZodEnum<{
    feature: "feature";
    price: "price";
}>;
//# sourceMappingURL=groupentitytype.d.ts.map