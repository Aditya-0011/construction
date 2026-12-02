import { checkEnv } from "../env.config";

const { values, errors } = checkEnv(import.meta.env);

export const HOME_URL = values.VITE_HOME_URL;

export const ENV_ERRORS: readonly string[] = errors;
