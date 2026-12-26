export const baseUrl = "https://practicesoftwaretesting.com";

export function pageUrl(path: string): string {
  return `${baseUrl}${path}`;
}

export default function greet(): string {
  return "helpers loaded";
}
