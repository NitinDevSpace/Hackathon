import axios from "axios";
import { apiRoot, env } from "../../config/env";

export const apiClient = axios.create({
  baseURL: apiRoot,
  timeout: env.apiTimeoutMs,
  headers: {
    "Content-Type": "application/json",
  },
});
