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
    // console.log(data, "data +++++++++++++++++++");

    try {
      const foundAdmin = await this.userModel.findOne({ _id: data.createdBy });

      if (foundAdmin.role !== "admin") {
        throw new CalmError("", "You are not authorized");
      }

      const product = await this.model.create({
        name: data.name,
        categoryId: data.categoryId,
        brandName: data.brandName,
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

      return { data: product.toJSON() };
    } catch (error) {
      throw error;
    }
  }

  //	Total stock per product
  async totalStockPerProduct(data) {
    try {
      const foundAdmin = await this.userModel.findOne({ _id: data.createdBy });

      if (foundAdmin.role !== "admin") {
        throw new CalmError("", "You are not authorized to see report");
      }
      const totalStock = await this.model.aggregate([
        {
          $lookup: {
            from: "skus",
            localField: "_id",
            foreignField: "productId",
            as: "skuField",
          },
        },
        {
          $unwind: {
            path: "$skuField",
          },
        },
        {
          $lookup: {
            from: "inventories",
            localField: "skuField._id",
            foreignField: "skuId",
            as: "inventoryField",
          },
        },
        {
          $unwind: {
            path: "$inventoryField",
          },
        },
        {
          $group: {
            _id: "$name",
            totalStock: {
              $sum: "$inventoryField.stock",
            },
          },
        },
        {
          $project: {
            _id: 0,
            name: "$_id",
            totalStock: 1,
          },
        },
        {
          $sort: {
            totalStock: -1,
          },
        },
      ]);

      return { data: this.parseObj(totalStock) };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { ProductService };
