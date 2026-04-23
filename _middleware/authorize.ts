import jwt from "jsonwebtoken";
import config from "../config.json";
import db from "../_helpers/db";
import Role from "../_helpers/role";

const { secret } = config;

export default authorize;

function authorize(roles: any = []) {
  if (typeof roles === "string") {
    roles = [roles];
  }

  return [
    verifyJwt,
    async (req: any, res: any, next: any) => {
      const account = await db.Account.findByPk(req.user.id);

      if (!account || (roles.length && !roles.includes(account.role))) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      req.user.role = account.role;
      const refreshTokens = await account.getRefreshTokens();
      req.user.ownsToken = (token: any) =>
        !!refreshTokens.find((x: any) => x.token === token);
      next();
    },
  ];
}

function verifyJwt(req: any, res: any, next: any) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  jwt.verify(token, secret, (err: any, decoded: any) => {
    if (err) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.user = decoded;
    next();
  });
}
