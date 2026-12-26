const title: string = "Search returns matches";
const statusCode: number = 200;
const passed: boolean = true;

let browser = "chrome";        // inferred: string

let errorText: string | null = null;    // nothing, on purpose
let duration: number | undefined;       // not set yet

console.log(title, statusCode, passed);
console.log(typeof browser, errorText, duration);
