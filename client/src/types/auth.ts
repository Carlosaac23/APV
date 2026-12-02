export interface VeterinarianProfile {
  _id: string;
  name: string;
  email: string;
  phone: string | null;
  web: string | null;
}

export interface ProfileInput {
  name: string;
  email: string;
  phone: string;
  web: string;
}

export interface PasswordInput {
  current_password: string;
  new_password: string;
}
