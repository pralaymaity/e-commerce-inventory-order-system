"use strict";
const { CalmError } = require("../../../system/core/CalmError");
const { CalmService } = require("../../../system/core/CalmService");

class CategoryService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model, userModel) {
    super(model);
    this.userModel = userModel;
  }

  async categoryCreate(data) {
    try {
      const foundAdmin = await this.userModel.findOne({ _id: data.createdBy });

      if (foundAdmin.role !== "admin") {
        throw new CalmError("", "You are not authorized");
      }

      const item = await this.model.create(data);
      if (item) {
        return { data: item.toJSON() };
      }
      throw new Error("UNKNOWN_ERROR");
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { CategoryService };
