export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

const response: LoginResponse = {
  access_token: "made-up-value",
  token_type: "bearer",
  expires_in: 300,
};

console.log(`Token type: ${response.token_type}`);
