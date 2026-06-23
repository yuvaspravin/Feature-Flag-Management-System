import prisma from "../config/prisma.js";

export const findByKeyAndOrg = async (organizationId, featureKey) => {
  return await prisma.featureFlag.findUnique({
    where: {
      featureKey_organizationId: {
        featureKey,
        organizationId,
      },
    },
  });
};

export const findByIdAndOrg = async (id, organizationId) => {
  return await prisma.featureFlag.findFirst({
    where: {
      id,
      organizationId,
    },
  });
};

export const create = async ({ organizationId, featureKey, enabled }) => {
  return await prisma.featureFlag.create({
    data: {
      organizationId,
      featureKey,
      enabled,
    },
  });
};

export const findAllByOrg = async (organizationId) => {
  return await prisma.featureFlag.findMany({
    where: { organizationId },
    orderBy: { createdAt: "desc" },
  });
};

export const findOtherByKeyAndOrg = async (id, organizationId, featureKey) => {
  return await prisma.featureFlag.findFirst({
    where: {
      organizationId,
      featureKey,
      NOT: {
        id,
      },
    },
  });
};

export const update = async (id, { featureKey, enabled }) => {
  return await prisma.featureFlag.update({
    where: { id },
    data: {
      featureKey,
      enabled,
    },
  });
};

export const deleteById = async (id) => {
  return await prisma.featureFlag.delete({
    where: { id },
  });
};

export default {
  findByKeyAndOrg,
  findByIdAndOrg,
  create,
  findAllByOrg,
  findOtherByKeyAndOrg,
  update,
  deleteById,
};
