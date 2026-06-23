import OrganizationRepository from "../repositories/organization.repository.js";
import AppError from "../errors/AppError.js";

const createOrganization = async ({ name }) => {
  const existingOrganization = await OrganizationRepository.findByName(name);

  if (existingOrganization) {
    throw new AppError("Organization already exists", 409);
  }

  return await OrganizationRepository.create({ name });
};

const getOrganizations = async () => {
  return await OrganizationRepository.findAll();
};

const getPublicOrganizations = async () => {
  return await OrganizationRepository.findAllPublic();
};

const updateOrganization = async (id, { name }) => {
  const organization = await OrganizationRepository.findById(id);
  if (!organization) {
    throw new AppError("Organization not found", 404);
  }

  const existingOrganization = await OrganizationRepository.findByNameExcludingId(
    name,
    id,
  );

  if (existingOrganization) {
    throw new AppError("Organization name already exists", 409);
  }

  return await OrganizationRepository.update(id, { name });
};

const deleteOrganization = async (id) => {
  const organization = await OrganizationRepository.findById(id);
  if (!organization) {
    throw new AppError("Organization not found", 404);
  }

  await OrganizationRepository.deleteWithRelations(id);
};

export default {
  createOrganization,
  getOrganizations,
  getPublicOrganizations,
  updateOrganization,
  deleteOrganization,
};
