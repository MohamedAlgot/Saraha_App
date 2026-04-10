import { OAuth2Client } from "google-auth-library";
import {
  BadRequestException,
  compare,
  ConflictException,
  encrypto,
  generateToken,
  hash,
  NotFoundException,
  sendMail,
  SYS_MESSAGE,
  SYS_ROLE,
  UnauthorizedException,
  verifyToken,
} from "../common/index.js";
import { otpRepository } from "../DB/models/otp/otp.repository.js";

import { userRepository } from "../DB/models/user/user.repository.js";
import { checkUserExits, creatUser } from "../modules/user/user.service.js";

import { client } from "../DB/redis.connection.js";

export const signUp = async (body) => {
  const { email, phoneNumber } = body;
  const userExits = await checkUserExits({
    $or: [
      { email: { $eq: email, $exists: true, $ne: null } },
      { phoneNumber: { $eq: phoneNumber, $exists: true, $ne: null } },
    ],
  });
  if (userExits)
    throw new ConflictException(SYS_MESSAGE.USER_ALREADY_EXISTS, {
      cause: 409,
    });
  body.role = SYS_ROLE.user;
  body.password = await hash(body.password);
  if (body.phoneNumber) {
    body.phoneNumber = encrypto(body.phoneNumber);
  }

  await sendOTP(body);

  await client.set(email, JSON.stringify(body));

  // return await creatUser(body);
};

export const login = async (body) => {
  const { password, email } = body;
  const userExits = await checkUserExits({
    email: { $eq: email, $exists: true, $ne: null },
  });
  const match = await compare(
    password,
    userExits?.password ||
      "$2a$12$rfGYWLpAdf8W0/e.T2E0ZO8wxLO4O/HVknNHVHvcnMuG9GRBr87oq",
  );
  if (!userExits) throw new NotFoundException("invalid credentials");
  if (!match) throw new NotFoundException("invalid credentials");

  const { accessToken, refreshToken } = generateToken({
    sub: userExits._id,
    email: userExits.email,
    role: userExits.role,
  });
  await client.set(`refreshToken:${userExits._id}`, refreshToken);
  return { accessToken, refreshToken };
};

export const verifyAccount = async (body) => {
  const { otp, email } = body;
  const otpDoc = await client.get(`${email}:otp`);
  if (!otpDoc) throw new BadRequestException("expired otp");
  if (otp != otpDoc) {
    // otpDoc.attempts += 1;
    // if (otpDoc.attempts > 3) {
    //   await otpRepository.RemoveOne({ _id: otpDoc._id });
    //   throw new BadRequestException("too many tries");
    // }
    // await otpDoc.save();
    awa;
    throw new BadRequestException("invalid otp!");
  }
  // await userRepository.update({ email }, { isEmailVerified: true });
  let data = await client.get(email);
  await userRepository.create(JSON.parse(data));

  await client.del(email);
  await client.del(`${email}:otp`);

  const x = await otpRepository.RemoveOne({ _id: otpDoc._id });

  console.log(x);
  return true;
};

export async function sendOTP(body) {
  const { email } = body;
  // const otpDoc = await otpRepository.getOne({ email });
  const otpDoc = await client.exists(`${email}:otp`);
  if (otpDoc)
    throw new BadRequestException("cannot send still otp,your otp still valid");

  const otp = Math.floor(100000 + Math.random() * 900000);

  await client.set(`${email}:otp`, otp, { EX: 2 * 60 });
  // await otpRepository.create({
  //   email: email,
  //   otp: otp,
  //   expiresAt: Date.now() + 1 * 60 * 1000,
  // });
  await sendMail({
    to: email,
    subject: "verify your account",
    html: `<p>your otp verify your account is ${otp}</p>`,
  });
}

export const logoutFromAllDevices = async (user) => {
  userRepository.update({ _id: user._id }, { CredentialsUpdateAt: Date.now() });
};

export const logout = async (tokenPayload, user) => {
  // await tokenRepository.create({
  //   token: tokenPayload.jti,
  //   userId: user._id,
  //   expiresAt: tokenPayload.exp * 1000,
  // });
  await client.set(`bl_${tokenPayload.jti}`, tokenPayload, {
    EX: Math.floor(
      (new Date(tokenPayload.exp * 1000).getTime() - Date.now()) / 1000,
    ),
  });
};

async function googleVerify(idToken) {
  const client = new OAuth2Client(
    "767023763797-rbu5hvaefvrcvb0i6o2ni9j8lg9or5fa.apps.googleusercontent.com",
  );
  const ticket = await client.verifyIdToken({ idToken });
  return ticket.getPayload();
}

export const loginWithToken = async (idToken) => {
  //token verify google>>false>>error
  const payload = await googleVerify(idToken);
  if (payload.email_verified == false) {
    throw new BadRequestException("refused email from google");
  }
  //new user >> create >> create token {accessToken,refresh}
  const user = await userRepository.getOne({ email: payload.email });
  if (!user) {
    const createdUser = await userRepository.create({
      email: payload.email,
      userName: payload.name,
      profilePic: payload.picture,
      isEmailVerified: true,
    });
    return generateToken({
      sub: creatUser._id,
      role: creatUser.role,
      provider: createdUser.provider,
    });
  }
  //create tokens {accessToken,refresh}
  return generateToken({
    sub: user._id,
    role: user.role,
    provider: user.provider,
  });
};

export const refreshTokenService = async (authorization) => {
  const payload = verifyToken(
    authorization,
    "jhfdbvhbwgruhdjssdddffgghhjjdhdbdjhfdh",
  );

  const cashedRefreshToken = await client.get(`refreshToken:${payload.sub}`);
  if (cashedRefreshToken != authorization) {
    await logoutFromAllDevices({ _id: payload.sub });
    await client.del(`refreshToken:${payload.sub}`);
    throw new UnauthorizedException(" you are not authorized");
  }

  console.log(payload);
  delete payload.iat;
  delete payload.exp;
  const { accessToken, refreshToken } = generateToken(payload);
  await client.set(`refreshToken:${payload.sub}`, refreshToken);
  return { accessToken, refreshToken };
};
