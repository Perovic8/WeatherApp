import { apiGet, apiPost } from "./http";
import type { AuthResponseDto, LoginRequestDto, RegisterRequestDto } from "../types/auth";

export const authApi = {
  register: (dto: RegisterRequestDto) =>
    apiPost<AuthResponseDto, RegisterRequestDto>("/auth/register", dto),

  login: (dto: LoginRequestDto) =>
    apiPost<AuthResponseDto, LoginRequestDto>("/auth/login", dto),

  logout: () =>
    apiPost<Record<string, never>, undefined>("/auth/logout"),

  me: () =>
    apiGet<AuthResponseDto>("/auth/me"),
};
