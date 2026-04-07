export type Role = "FIELD_AGENT" | "DIRECTOR";

export interface Operative {
  id: number;
  codename: string;
  password: string; // hashed password
  role: Role;
}