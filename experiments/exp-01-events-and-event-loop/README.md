# Experiment 1: EventEmitter, DOM-like Events & Event Loop

## Aim
1. Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`.
2. Simulate DOM-like event handling in Node.js using the `events` module.
3. Visualize the Node.js event loop using `setTimeout`, `setImmediate`, and `process.nextTick`.

## Files
- `1-custom-emitter.js` — Custom `EventEmitter` class emitting `greet` and `exit` events.
- `2-dom-event-simulation.js` — `MockDOMElement` class with `addEventListener` and `dispatchEvent`.
- `3-event-loop-visualization.js` — Execution order demonstration of synchronous code, `process.nextTick`, `Promise.then`, `setTimeout`, and `setImmediate`.

## How to Run
```bash
node 1-custom-emitter.js
node 2-dom-event-simulation.js
node 3-event-loop-visualization.js
```

## Event Loop Execution Order
1. Synchronous code (`console.log`)
2. `process.nextTick()` callbacks
3. Promise microtasks (`Promise.then()`)
4. Timers phase (`setTimeout`) and Check phase (`setImmediate`)
