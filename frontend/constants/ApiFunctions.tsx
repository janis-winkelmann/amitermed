import { getSupabaseCookie } from "./Functions";

export const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const createLink = async (data: any) => {
  const response: any = await fetch(`${BASE_URL}/user/username`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: getSupabaseCookie(),
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

export const getLinks = async () => {
  const response: any = await fetch(`${BASE_URL}/user/usernames`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: getSupabaseCookie(),
    },
  });

  return response.json();
};
