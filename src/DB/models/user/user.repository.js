import { DBRepository } from "../../db.repository.js";
import { User } from "./user.models.js";

class UserRepository extends DBRepository {
  constructor() {
    super(User);
  }
}

export const userRepository = new UserRepository();
