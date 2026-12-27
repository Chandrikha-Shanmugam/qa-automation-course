interface RunResult {
  id: string;
  status: "pass" | "fail";
  durationMs: number;
}

export async function getResult(id: string): Promise<RunResult> {
  await new Promise((done) => setTimeout(done, 200));
  return { id, status: "pass", durationMs: 200 };
}

async function main(): Promise<void> {
  const result = await getResult("TC-SRCH-001");
  console.log(JSON.stringify(result, null, 2));
}

main();
