import wretch from "wretch";
import QueryStringAddon from "wretch/addons/queryString";

export const api = wretch("/api").addon(QueryStringAddon);
