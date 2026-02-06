"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { OrderService } = require("./order.service");
const { Order } = require("./order.model");
const { Inventory } = require("../inventory/inventory.model");
const { OrderDetail } = require("../order-detail/order-detail.model");
const { Sku } = require("../sku/sku.model");
const { User } = require("../user/user.model");
const orderDTO = require("./order.dto");
const autoBind = require("auto-bind"),
  orderService = new OrderService(
    new Order().getInstance(),
    new Inventory().getInstance(),
    new OrderDetail().getInstance(),
    new Sku().getInstance(),
    new User().getInstance(),
  );

class OrderController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...orderDTO };
    autoBind(this);
  }

  async insert(req, res, next) {
    try {
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.insert(
        new this.dto.InsertDTO(req.body),
      );

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new OrderController(orderService);
