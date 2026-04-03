import { UserModel } from "../../DB/model/user.model.js";

// 1. Create a new user (using build and save) (make sure that the email does not exist before)[cite: 4]
export const signup = async (userData) => {
  const existingUser = await UserModel.findOne({
    where: { email: userData.email },
  });
  if (existingUser) {
    return { status: 409, message: "Email already exists." };
  }

  const newUser = UserModel.build(userData);
  await newUser.save();
  return { status: 201, message: "User added successfully." };
};

// 2. Create or update based on PK and use skip validation option.[cite: 4]
export const upsertUser = async (id, userData) => {
  await UserModel.upsert({ id, ...userData }, { validate: false });
  return { status: 200, message: "User created or updated successfully" };
};

// 3. Write an API endpoint to find a user by their email address.[cite: 4]
export const getUserByEmail = async (email) => {
  const user = await UserModel.findOne({ where: { email } });
  if (!user) {
    return { status: 404, message: "no user found" };
  }
  return { status: 200, user };
};

// 4. Retrieve a user by their PK, excluding the "role" field from the response.[cite: 4]
export const getUserById = async (id) => {
  const user = await UserModel.findByPk(id, {
    attributes: { exclude: ["role"] },
  });
  if (!user) {
    return { status: 404, message: "no user found" };
  }
  return { status: 200, user };
};