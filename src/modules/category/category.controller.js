"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { CategoryService } = require("./category.service");
const { Category } = require("./category.model");
const { User } = require("../user/user.model");
const categoryDTO = require("./category.dto");
const autoBind = require("auto-bind"),
  categoryService = new CategoryService(
    new Category().getInstance(),
    new User().getInstance(),
  );

class CategoryController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...categoryDTO };
    autoBind(this);
  }
}

module.exports = new CategoryController(categoryService);
