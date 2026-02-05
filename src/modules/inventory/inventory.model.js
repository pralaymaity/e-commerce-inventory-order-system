"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");

class Inventory {
  initSchema() {
    const schema = new Schema(
      {
        skuId: {
          type: Schema.Types.ObjectId,
          ref: "sku",
          required: true,
        },
        stock: {
          type: Number,
          required: true,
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
      mongoose.model("inventory", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("inventory");
  }
}

module.exports = { Inventory };
