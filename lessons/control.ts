const status: number = 401;
const body: string = "";

if (status === 200 && body !== "") {
  console.log("OK");
} else if (status === 401 || status === 403) {
  console.log("Not allowed");
} else {
  console.log("Check the response");
}

switch (status) {
  case 200: console.log("success"); break;
  case 401: console.log("unauthorized"); break;
  default:  console.log("other");
}

if (!body) console.log("body is empty, which counts as false");
