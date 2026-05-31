export type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateUserPayload = {
  email: string;
  name: string;
  password: string;
};

export type UpdateUserPayload = {
  name?: string;
  email?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};
