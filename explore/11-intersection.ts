// Intersection
type Admin = { role: string };
type User = { name: string };

type AdminUser = Admin & User;

// Example values
let admin: Admin = { role: "superadmin" };
let user: User = { name: "Frank" };
let adminUser: AdminUser = { role: "manager", name: "Grace" };
