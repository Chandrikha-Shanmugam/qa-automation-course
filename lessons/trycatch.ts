function readPrice(text: string): number {
  const value = Number(text.replace("$", ""));
  if (Number.isNaN(value)) {
    throw new Error(`Not a price: ${text}`);
  }
  return value;
}

try {
  console.log(readPrice("$14.15"));
  console.log(readPrice("free"));
} catch (error) {
  if (error instanceof Error) console.log("Caught:", error.message);
}
