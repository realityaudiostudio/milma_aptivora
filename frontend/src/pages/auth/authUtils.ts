export interface PasswordResetRequest {
  username: string;
  role: string;
  otp: string;
  expiresAt: number;
  verified: boolean;
}

const STORAGE_KEY = "milmaPasswordResetRequest";

const isValidRequest = (value: any): value is PasswordResetRequest => {
  return (
    value &&
    typeof value.username === "string" &&
    typeof value.role === "string" &&
    typeof value.otp === "string" &&
    typeof value.expiresAt === "number" &&
    typeof value.verified === "boolean"
  );
};

const safeParse = (value: string | null): PasswordResetRequest | null => {
  if (!value) return null;

  try {
    const parsed = JSON.parse(value);
    return isValidRequest(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

export const generateOtp = () => String(Math.floor(1000 + Math.random() * 9000));

export const savePasswordResetRequest = (request: PasswordResetRequest) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
};

export const loadPasswordResetRequest = (): PasswordResetRequest | null => {
  if (typeof window === "undefined") return null;
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
};

export const clearPasswordResetRequest = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
};

export const updatePasswordResetRequest = (
  updates: Partial<Omit<PasswordResetRequest, "username" | "role">>,
) => {
  const request = loadPasswordResetRequest();
  if (!request) return null;

  const updated = {
    ...request,
    ...updates,
  };

  savePasswordResetRequest(updated);
  return updated;
};
