const AT = "access_token";
const RT = "refresh_token";

export const getAccessToken = () =>
  typeof window !== "undefined" ? localStorage.getItem(AT) : null;

export const setAccessToken = (token: string) =>
  typeof window !== "undefined" && localStorage.setItem(AT, token);

export const getRefreshToken = () =>
  typeof window !== "undefined" ? localStorage.getItem(RT) : null;

export const setRefreshToken = (token: string) =>
  typeof window !== "undefined" && localStorage.setItem(RT, token);

export const clearTokens = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AT);
    localStorage.removeItem(RT);
  }
};
