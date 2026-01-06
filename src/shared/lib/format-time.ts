export type DateInput = Date | string | number;

/**
 * Converts any valid date input to YYYY-MM-DD format
 * @param date - Date, timestamp, or date string
 * @returns formatted date string
 */
export const formatTime = (date: DateInput): string => {
  const d = new Date(date);

  if (Number.isNaN(d.getTime())) {
    throw new Error("Invalid date input");
  }

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};
