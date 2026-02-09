export const mapCategory: Record<string, string> = {
  Food: "🍔",
  Transport: "🚗",
  Gaming: "🎮",
  Health: "💊",
  Clothing: "👕",
  Utilities: "🏠",
};

export const gridCategories: Record<string, string>[] = [
  { label: "Food", icon: "🍔" },
  { label: "Transport", icon: "🚗" },
  { label: "Gaming", icon: "🎮" },
  { label: "Health", icon: "💊" },
  { label: "Clothing", icon: "👕" },
  { label: "Utilities", icon: "🏠" },
];
export const CATEGORY_COLORS: Record<string, string> = {
  Food: "#0EA5E9", // Blue
  Transport: "#06B6D4", // Cyan
  Gaming: "#A78BFA", // Purple
  Health: "#F472B6", // Pink
  Clothing: "#FB923C", // Orange
  Utilities: "#34D399", // Green
};

export const formatNumberWithCommas = (value: number | string): string => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "0";

  return num.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

// Remove commas
export const removeCommas = (value: string): string => {
  return value.replace(/,/g, "");
};

// Format currency with symbol
export const formatCurrency = (value: number, symbol: string = "$"): string => {
  if (isNaN(value)) return `${symbol}0.00`;

  return `${symbol}${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const getCategoryColor = (category: string) => {
  return CATEGORY_COLORS[category] || "#6B7280";
};
