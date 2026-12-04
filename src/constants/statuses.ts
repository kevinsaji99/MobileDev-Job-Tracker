// in the order they show on screen
// as const keeps the exact strings, so Status below is a real union type and not just string
export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"] as const;

// built from STATUSES so the type updates if the list ever does
export type Status = (typeof STATUSES)[number];

// shared by every screen so the colours always match; all dark enough for white text
export const STATUS_COLOURS: Record<Status, string> = {
  Applied: "#1D4ED8", // blue
  Interview: "#B45309", // amber
  Offer: "#15803D", // green
  Rejected: "#B91C1C", // red
};

// light tints just for card backgrounds, so dark text stays easy to read on them
export const STATUS_TINTS: Record<Status, string> = {
  Applied: "#EFF6FF", // light blue
  Interview: "#FFFBEB", // light amber
  Offer: "#F0FDF4", // light green
  Rejected: "#FEF2F2", // light red
};
