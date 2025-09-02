export const formatEtcToGmt = (value: string) => {
  if (!value) return "";

  try {
    // Expected input format: "Fri, Aug 01 2025, 08:53:51 AM"
    // If already in this format, just clean it up (if needed) and return
    return value.replace(/\s{2,}/g, " ").trim();
  } catch (err) {
    console.error("formatEtcToGmt error:", err, "for value:", value);
    return "Invalid date";
  }
};