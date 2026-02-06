"use strict";
const { CalmError } = require("../../../system/core/CalmError");
const { CalmService } = require("../../../system/core/CalmService");

class OrderService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model, inventoryModel, orderDetailsModel, skuModel, userModel) {
    super(model);
    ((this.inventoryModel = inventoryModel),
      (this.orderDetailsModel = orderDetailsModel),
      (this.skuModel = skuModel),
      (this.userModel = userModel));
  }

  async insert(data) {
    try {
      // 1. Validate user
      const foundUser = await this.userModel.findOne({ _id: data.createdBy });

      if (!foundUser || foundUser.role !== "user") {
        throw new CalmError("", "You are not a customer");
      }

      // Initialize total
      let totalAmount = 0;

      //  Loop through items
      for (let eachItem of data.items) {
        //  Find SKU
        const foundSKU = await this.skuModel.findOne({
          _id: eachItem.skuId,
        });

        // console.log(foundSKU, "sku found +++++++++++++++");

        if (!foundSKU) {
          throw new CalmError("", "SKU not found");
        }

        //convert the price string to number
        const rawPrice = foundSKU.attributes.get("price");
        const price = Number(rawPrice);

        // console.log(price, "price +++++++++++++++++++");

        if (Number.isNaN(price)) {
          throw new CalmError("", "Invalid SKU price");
        }

        //  Calculate total
        totalAmount += price * eachItem.quantity;

        // 3.4 Reduce inventory safely (atomic)
        const reduceStock = await this.inventoryModel.findOneAndUpdate(
          {
            skuId: eachItem.skuId,
            stock: { $gte: eachItem.quantity },
          },
          {
            $inc: { stock: -eachItem.quantity },
          },
          { new: true },
        );

        if (!reduceStock) {
          throw new CalmError("", "Insufficient stock");
        }
      }

      // Create Order
      const order = await this.model.create({
        userId: data.createdBy,
        totalAmount,
      });

      // Create OrderDetails
      const orderDetails = data.items.map((item) => ({
        orderId: order._id,
        skuId: item.skuId,
        quantity: item.quantity,
      }));

      await this.orderDetailsModel.insertMany(orderDetails);

      return { data: order };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { OrderService };
