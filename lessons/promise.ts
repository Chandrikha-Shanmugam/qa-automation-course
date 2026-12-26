function fakeRequest(ok: boolean): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ok) resolve("200 OK");
      else reject(new Error("500"));
    }, 100);
  });
}

fakeRequest(true).then((r) => console.log("then:", r));
fakeRequest(false).catch((e) => console.log("catch:", e.message));
console.log("requests sent");
