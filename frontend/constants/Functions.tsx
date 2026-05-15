const CookieName = "sb-gbsagasfzyrbrxpzambz-auth-token=";

export const getSupabaseCookie = () => {
  if (typeof window === "undefined") return false;

  const cookies = document.cookie;

  const cookieArr = cookies.split(CookieName)[1];
  const parsedCookie = JSON.parse(decodeURIComponent(cookieArr));
  const supabaseCookieToken = parsedCookie[0];

  return supabaseCookieToken;
};

export async function copyToClipboard(text: string) {
  try {
    navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    return false;
  }
}
