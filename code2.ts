// Step 1: Import React and Component (same as before)
import React, { Component } from 'react';

// Step 2: Define an interface for the component's State
// This explicitly tells TypeScript what properties exist in our state
// and what types they should be
interface CounterState {
  count: number; // 'count' must always be a number
}

// Step 3: Define an interface for Props
// Even though Counter has no props, TypeScript's Component class requires
// us to define both Props and State types
// We use an empty object type {} to indicate no props are expected
interface CounterProps {}

// Step 4: Update the class definition to include TypeScript generics
// Component<CounterProps, CounterState> tells TypeScript:
// - CounterProps: what props this component accepts (none in this case)
// - CounterState: what the state object looks like
class Counter extends Component<CounterProps, CounterState> {
  
  // Step 5: Add explicit type to the state initialization
  // TypeScript will now enforce that 'count' is always a number
  state: CounterState = {
    count: 0 // Initial count value remains the same
  };

  // Step 6: Define the return type of the increment method
  // void means this function doesn't return any value
  // The arrow function syntax remains the same
  increment = (): void => {
    // setState remains the same - TypeScript knows 'count' must be a number
    this.setState({ count: this.state.count + 1 });
  };

  // Step 7: Define the return type of render method
  // React.ReactNode is the type for anything that can be rendered
  render(): React.ReactNode {
    // Step 8: Fix the original JSX formatting issue
    // (The original code had a line break between return and the JSX,
    // which would cause issues - fixed here)
    return (
      <div>
        {/* Accessing state.count is type-safe now */}
        <p>Count: {this.state.count}</p>
        
        {/* onClick handler is properly typed through the increment method */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 9: Export remains the same
export default Counter;