const step = (name: string): Promise<string> =>
  new Promise((done) => setTimeout(() => done(name + " done"), 100));

async function run(): Promise<void> {
  console.log("start");
  console.log(await step("open page"));
  console.log(await step("click"));

  const late = step("check");       // await forgotten
  console.log(late);
}

run();
