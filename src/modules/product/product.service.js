"use strict";
const { CalmError } = require("../../../system/core/CalmError");
const { CalmService } = require("../../../system/core/CalmService");

class ProductService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model, userModel, skuModel, inventoryModel) {
    super(model);
    this.userModel = userModel;
    this.skuModel = skuModel;
    this.inventoryModel = inventoryModel;
  }

  async productCreate(data) {
    console.log(data, "data +++++++++++++++++++");

    try {
      const foundAdmin = await this.userModel.findOne({ _id: data.createdBy });

      if (foundAdmin.role !== "admin") {
        throw new CalmError("", "You are not authorized");
      }

      const product = await this.model.create({
        name: data.name,
        categoryId: data.categoryId,
        brandName: data.brandName,
        price: data.price,
      });

      if (!product) {
        throw new CalmError("", "product not inserted");
      }

      for (const skuItem of data.skus) {
        // Create SKU
        const sku = await this.skuModel.create({
          productId: product._id,
          attributes: skuItem.attributes,
        });

        // Create Inventory for that SKU
        await this.inventoryModel.create({
          skuId: sku._id,
          stock: skuItem.stock,
        });
      }

      return {data : product.toJSON()}
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { ProductService };
