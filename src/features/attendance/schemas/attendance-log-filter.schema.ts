import { z } from "zod";

// sama dengan aturan di BE: endDate tidak boleh sebelum startDate
export const attendanceLogFilterSchema = z
  .object({
    startDate: z.string(),
    endDate: z.string(),
    order: z.enum(["asc", "desc"]),
  })
  .refine(
    (value) =>
      !value.startDate || !value.endDate || value.endDate >= value.startDate,
    {
      path: ["endDate"],
      message: "End date cannot be before start date",
    },
  );

export type AttendanceLogFilterValues = z.infer<
  typeof attendanceLogFilterSchema
>;
