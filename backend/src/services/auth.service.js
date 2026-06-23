import AuthRepository from "../repositories/auth.repository.js";
import OrganizationRepository from "../repositories/organization.repository.js";
import AppError from "../errors/AppError.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";

const superAdminLogin = async ({ email, password }) => {
  if (
    email !== process.env.SUPER_ADMIN_EMAIL ||
    password !== process.env.SUPER_ADMIN_PASSWORD
  ) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken({
    email,
    role: "SUPER_ADMIN",
  });

  return {
    token,
    user: {
      email,
      role: "SUPER_ADMIN",
    },
  };
};

const adminSignup = async ({ name, email, password, organizationId }) => {
  const organization = await OrganizationRepository.findById(organizationId);

  if (!organization) {
    throw new AppError("Organization not found", 404);
  }

  const existingUser = await AuthRepository.findUserByEmail(email);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const hashedPassword = await hashPassword(password);

  const user = await AuthRepository.createUser({
    name,
    email,
    password: hashedPassword,
    role: "ORG_ADMIN",
    organizationId,
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    organizationId: user.organizationId,
  };
};

const adminLogin = async ({ email, password }) => {
  const user = await AuthRepository.findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
    organizationId: user.organizationId,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
    },
  };
};

export default {
  superAdminLogin,
  adminSignup,
  adminLogin,
};
