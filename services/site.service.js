import { createError } from "../middleware/errorMiddleware.js";
import Site from "../models/siteModel.js";

const sitService = {
  create: async (data) => {
    if (!data.name || !data.address || !data.location?.coordinates) {
      throw createError("Please provide all required site information", 400);
    }

    const existingSite = await Site.findOne({ name: data.name });

    if (existingSite) {
      throw createError("Site name already exists", 409);
    }

    const site = await Site.create(data);

    return { msg: `${site.name} has been created`, site };
  },

  update: async (data, { id }) => {
    // console.log(id,data);
    const site = await Site.findById(id);
    if (!site) throw createError("Site not found", 404);
    // Check duplicate name only if name is changed
    if (data.name && data.name.trim() !== site.name) {
      const existingSite = await Site.findOne({
        name: data.name.trim(),
        _id: { $ne: id },
      });
      if (existingSite) {
        throw createError("Site name already exists", 409);
      }
    }
    const updatedSite = await Site.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true },
    );

    return {
      msg: `${updatedSite.name} has been updated`,
      site: updatedSite,
    };
  },

  get: async () => {
    return await Site.find().lean();
  },
};

export default sitService;
