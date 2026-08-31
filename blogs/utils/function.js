// Backward-compatible exports from utils/api.js
export * from "./api";

export const getData = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
};
