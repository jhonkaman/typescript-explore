type User = {
  id: number;
  name: string;
  isActive?: boolean;
};

// Utility types
type PartialUser = Partial<User>;
type RequiredUser = Required<User>;
type ReadonlyUser = Readonly<User>;
type PickUser = Pick<User, "name">;
type OmitUser = Omit<User, "id">;
type RecordType = Record<string, number>;
