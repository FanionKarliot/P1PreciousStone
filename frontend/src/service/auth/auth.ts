import axios from "axios";
import { APP_URL } from "../../utils/constants/api/api.config";

export const register = (data: any) => axios.post(`${APP_URL}/register`, data);
export const login = (data: any) => axios.post(`${APP_URL}/login`, data);