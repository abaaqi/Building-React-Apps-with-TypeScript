// Step 1: Import React (same as before, but we'll add TypeScript types)
import React from 'react';

// Step 2: Define an interface for the component's props
// This replaces the implicit { name } prop destructuring with a typed definition
// TypeScript requires us to explicitly define what props our component accepts
interface GreetingProps {
  name: string; // Define 'name' as a required string prop
}

// Step 3: Convert the functional component to use TypeScript
// React.FC<GreetingProps> tells TypeScript this is a Functional Component
// that accepts GreetingProps as its props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 4: The JSX remains the same - TypeScript doesn't change the rendering logic
  return <div>Hello, {name}!</div>;
};

// Step 5: Export remains the same
export default Greeting;