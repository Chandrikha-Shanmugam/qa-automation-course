/** read a secret from the environment, and stop with a clear message when it is missing */
export function secret(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name} (see .env.example)`);
  return value;
}
