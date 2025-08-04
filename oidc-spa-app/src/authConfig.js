import { UserManager } from "oidc-client-ts";

const settings = {
  authority: "https://accounts.google.com",
  client_id: "798145511826-b83h7o2u35dr171pj1be7ddj559mshnm.apps.googleusercontent.com",
  redirect_uri: "http://localhost:3000/callback",
  response_type: "code", // ✅ Correct for PKCE
  scope: "openid profile email",
  post_logout_redirect_uri: "http://localhost:3000",
};

export const userManager = new UserManager(settings);
