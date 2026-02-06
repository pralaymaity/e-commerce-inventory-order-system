"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { ProductService } = require("./product.service");
const { Product } = require("./product.model");
const { Sku } = require("../sku/sku.model");
const { Inventory } = require("../inventory/inventory.model");
const { User } = require("../user/user.model");
const productDTO = require("./product.dto");
const autoBind = require("auto-bind"),
  productService = new ProductService(
    new Product().getInstance(),
    new User().getInstance(),
    new Sku().getInstance(),
    new Inventory().getInstance(),
  );

class ProductController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...productDTO };
    autoBind(this);
  }

  async productCreate(req, res, next) {
    try {
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.productCreate(
        new this.dto.InsertDTO(req.body),
      );

      res.sendCalmResponse(new this.dto.GetDTO(response.data));
    } catch (e) {
      next(e);
    }
  }

  //	Total stock per product
  async totalStockPerProduct(req, res, next) {
    try {
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.totalStockPerProduct(req.body);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new ProductController(productService);
