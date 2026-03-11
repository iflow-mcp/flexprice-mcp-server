import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const DataType: {
    readonly String: "string";
    readonly Number: "number";
    readonly Date: "date";
    readonly Array: "array";
};
export type DataType = ClosedEnum<typeof DataType>;
export declare const DataType$zodSchema: z.ZodEnum<{
    string: "string";
    number: "number";
    date: "date";
    array: "array";
}>;
//# sourceMappingURL=datatype.d.ts.map