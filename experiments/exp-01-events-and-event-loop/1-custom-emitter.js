const EventEmitter = require("events");

class CustomEmitter extends EventEmitter {}

const emitter = new CustomEmitter();

// Register listeners for "greet" and "exit"
emitter.on("greet", (name) => {
  console.log(`Hello, ${name}! Welcome to FSD Workshop-I.`);
});

emitter.on("exit", (code = 0) => {
  console.log(`Exiting program gracefully with status code: ${code}. Goodbye!`);
});

// Trigger events
console.log("--- Custom EventEmitter Demo ---");
emitter.emit("greet", "Student");
emitter.emit("greet", "Developer");
emitter.emit("exit", 0);
