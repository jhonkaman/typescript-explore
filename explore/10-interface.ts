// Interface
interface User2 {
  id: number;
  name: string;
  isActive?: boolean; // optional
}

// Example values
let userC: User2 = { id: 1, name: "Charlie" };
let userD: User2 = { id: 2, name: "Dana", isActive: true };
let userE: User2 = { id: 3, name: "Eve", isActive: false };
