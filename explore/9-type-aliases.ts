// Type aliases
type ID = string | number;

type User1 = {
  id: ID;
  name: string;
};

// Example values
let userId1: ID = "user123";
let userId2: ID = 789;

let userA: User1 = { id: "user123", name: "Alice" };
let userB: User1 = { id: 789, name: "Bob" };
