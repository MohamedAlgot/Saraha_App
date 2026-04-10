import { BadRequestException, NotFoundException, SYS_MESSAGE, verifyToken } from "../common/index.js";
import { tokenRepository } from "../DB/models/token/token.repository.js";
import { client } from "../DB/redis.connection.js";
import { getProfile } from "../modules/user/user.service.js";

export const isAuthenticated = async (req, res, next) => {
  const { authorization } = req.headers;

  const payload = verifyToken(
    authorization,
    "jhfdbvhbwgruhdjbdhgdbvdhvdhdbdjhfdh",
  );
  const user = await getProfile({ _id: payload.sub });
  if (!user) throw new NotFoundException(SYS_MESSAGE.USER_NOT_FOUND);
  console.log(user.CredentialsUpdateAt.getTime()," ",payload.iat*1000);
  
  if(new Date(user.CredentialsUpdateAt).getTime() > payload.iat*1000){
    throw new BadRequestException("invalid Token");
  }

  // const tokenExist= await tokenRepository.getOne({token:payload.jti});
  const tokenExist=await client.get(`bl_${payload.jti}`);
  if(tokenExist) throw new BadRequestException("revoked token"); 

  req.user = user;
  req.payload=payload;
  next();
};
