// The faulty training copy uses addresses like /#/auth/login, so build full addresses here.
export const SITE = process.env.BASE_URL ?? "https://practicesoftwaretesting.com";
export const url = (path: string) => SITE + path;
