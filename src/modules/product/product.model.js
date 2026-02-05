"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");

class Product {
  initSchema() {
    const schema = new Schema(
      {
        name: {
          type: String,
          required: true,
        },
        categoryId: {
          type: Schema.Types.ObjectId,
          ref: "category",
        },
        brandName: {
          type: String,
          required: true,
        },
        price: {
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
      mongoose.model("product", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("product");
  }
}

module.exports = { Product };
