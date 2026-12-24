const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2020-04" becomes "April 2020"; "present" becomes "present". */
export function formatMonth(value: string): string {
  if (value === "present") return "present";
  const [year, month] = value.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

/** "2027-01-15" becomes "January 15, 2027". */
export function formatDay(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return `${months[month - 1]} ${day}, ${year}`;
}
