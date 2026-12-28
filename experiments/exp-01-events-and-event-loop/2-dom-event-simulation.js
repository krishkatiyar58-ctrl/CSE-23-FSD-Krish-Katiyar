const EventEmitter = require("events");

// Simulating DOM-like EventTarget elements in Node.js
class MockDOMElement extends EventEmitter {
  constructor(tag, id) {
    super();
    this.tag = tag;
    this.id = id;
  }

  addEventListener(eventName, handler) {
    this.on(eventName, handler);
  }

  dispatchEvent(eventName, detail = {}) {
    const event = {
      type: eventName,
      target: { tag: this.tag, id: this.id },
      detail,
      timestamp: new Date().toISOString(),
    };
    this.emit(eventName, event);
  }
}

const submitBtn = new MockDOMElement("button", "submit-btn");
const emailInput = new MockDOMElement("input", "email-field");

// Attach DOM-like event listeners
emailInput.addEventListener("input", (event) => {
  console.log(`[${event.target.id}] input value changed -> "${event.detail.value}"`);
});

submitBtn.addEventListener("mouseover", (event) => {
  console.log(`[${event.target.id}] mouse hovered at ${event.timestamp}`);
});

submitBtn.addEventListener("click", (event) => {
  console.log(`[${event.target.id}] button clicked! Submitting form for: ${event.detail.email}`);
});

// Simulate user interactions
console.log("--- DOM-like Event Handling Simulation ---");
emailInput.dispatchEvent("input", { value: "student@example.com" });
submitBtn.dispatchEvent("mouseover");
submitBtn.dispatchEvent("click", { email: "student@example.com" });
