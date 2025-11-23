export const getCookieNames = () => {
  if (typeof document === "undefined") return [];

  if (!document.cookie || document.cookie.trim() === "") return [];

  return document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.length > 0);
};
