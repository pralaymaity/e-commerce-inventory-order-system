"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");

class Order {
  initSchema() {
    const schema = new Schema(
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },

        totalAmount: {
          type: Number,
          required: true,
        },

        status: {
          type: String,
          enum: ["PLACED", "CONFIRMED", "CANCELLED"],
          default: "PLACED",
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
      mongoose.model("order", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("order");
  }
}

module.exports = { Order };
