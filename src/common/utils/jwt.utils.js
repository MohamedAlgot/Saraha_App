import jwt from "jsonwebtoken";
import crypto from "node:crypto";
export function signToken(payload,secret,option){
  payload.jti=crypto.randomBytes(10).toString("hex");
return jwt.sign(payload,secret,option);
}
export function verifyToken(token,secret){
    return jwt.verify(token,secret);
}

export const generateToken = (payload)=>{
  const accessToken = signToken(
    payload,
    "jhfdbvhbwgruhdjbdhgdbvdhvdhdbdjhfdh",
    {
      expiresIn:"2h",
    },
  );
  const refreshToken = signToken(
    payload,
    "jhfdbvhbwgruhdjssdddffgghhjjdhdbdjhfdh",
    {
      expiresIn: "1y",
    },
  );
  return {accessToken,refreshToken};
}