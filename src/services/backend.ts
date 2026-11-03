import axios from "axios"
import {env} from "../config/env.ts"

export const backend = axios.create({baseURL: env.apiBaseUrl})
