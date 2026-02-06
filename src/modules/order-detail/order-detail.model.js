"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");

class OrderDetail {
  initSchema() {
    const schema = new Schema(
      {
        orderId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "order",
          required: true,
        },

        skuId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "sku",
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        createdBy: {
          type: Schema.Types.ObjectId,
          ref: "user",
        },
        updatedBy: {
          type: Schema.Types.ObjectId,
          ref: "user",
        },
      },
      { timestamps: true },
    );

    schema.plugin(uniqueValidator);
    try {
      mongoose.model("orderDetail", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("orderDetail");
  }
}

module.exports = { OrderDetail };
