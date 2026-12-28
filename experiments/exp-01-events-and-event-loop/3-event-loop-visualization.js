console.log("1. [SYNC] Start of script");

// Macrotask: Timers phase
setTimeout(() => {
  console.log("5. [setTimeout - 0ms] Timers phase callback executed");
}, 0);

// Macrotask: Check phase
setImmediate(() => {
  console.log("6. [setImmediate] Check phase callback executed");
});

// Microtask: Runs before Promises and before moving to the next event loop phase
process.nextTick(() => {
  console.log("3. [process.nextTick] Highest-priority microtask executed");
});

// Microtask: Promise resolution
Promise.resolve().then(() => {
  console.log("4. [Promise.then] Microtask queue callback executed");
});

console.log("2. [SYNC] End of script");

// Demonstrating setTimeout vs setImmediate inside an I/O-style callback (order is deterministic)
setTimeout(() => {
  console.log("\n--- Inside a callback (deterministic order) ---");
  setTimeout(() => console.log("C. [setTimeout - 0ms inside timer]"), 0);
  setImmediate(() => console.log("B. [setImmediate inside timer] runs before setTimeout"));
  process.nextTick(() => console.log("A. [process.nextTick inside timer] runs first"));
}, 50);
