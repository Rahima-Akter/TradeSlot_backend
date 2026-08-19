export interface UpdateUserInput {
  name?: string;
  image?: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "TRADER";
  emailVerified: boolean;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}