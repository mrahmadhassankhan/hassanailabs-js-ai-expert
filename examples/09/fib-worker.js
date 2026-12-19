import { parentPort, workerData } from "node:worker_threads";
import { fib } from "./fib.js";

parentPort.postMessage(fib(workerData)); // send the answer back to the main thread
