import prisma from "../config/prisma.js";

export const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async ({ name, email, password, role, organizationId }) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      password,
      role,
      organizationId,
    },
  });
};

export default {
  findUserByEmail,
  createUser,
};
