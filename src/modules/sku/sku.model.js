"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");

class Sku {
  initSchema() {
    const schema = new Schema(
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "product",
          required: true,
        },
        attributes: {
          type: Map,
          of: String,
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
      mongoose.model("sku", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("sku");
  }
}

module.exports = { Sku };
