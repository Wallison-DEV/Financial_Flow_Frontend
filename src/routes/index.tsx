import {
  type RouteConfig,
  route,
} from "@react-router/dev/routes";

export default [
  route("/login", "./login/index.tsx"),
  route("/register", "./register/index.tsx"),
] satisfies RouteConfig;
