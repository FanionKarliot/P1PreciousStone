import axios from "axios";
import { APP_URL } from "../../utils/constants/api/api.config";

export const getUserAuth = () => axios.get(`${APP_URL}/public/user`);