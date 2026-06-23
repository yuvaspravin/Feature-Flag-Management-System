import prisma from "../config/prisma.js";

export const findByName = async (name) => {
  return await prisma.organization.findUnique({
    where: { name },
  });
};

export const findById = async (id) => {
  return await prisma.organization.findUnique({
    where: { id },
  });
};

export const create = async ({ name }) => {
  return await prisma.organization.create({
    data: { name },
  });
};

export const findAll = async () => {
  return await prisma.organization.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const findAllPublic = async () => {
  return await prisma.organization.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: "asc",
    },
  });
};

export const findByNameExcludingId = async (name, id) => {
  return await prisma.organization.findFirst({
    where: {
      name,
      NOT: {
        id,
      },
    },
  });
};

export const update = async (id, { name }) => {
  return await prisma.organization.update({
    where: { id },
    data: { name },
  });
};

export const deleteWithRelations = async (id) => {
  return await prisma.$transaction(async (tx) => {
    await tx.user.deleteMany({
      where: { organizationId: id },
    });

    await tx.featureFlag.deleteMany({
      where: { organizationId: id },
    });

    return await tx.organization.delete({
      where: { id },
    });
  });
};

export default {
  findByName,
  findById,
  create,
  findAll,
  findAllPublic,
  findByNameExcludingId,
  update,
  deleteWithRelations,
};
