'use strict';
const InventoryController = require( './inventory.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', InventoryController.getAll );
router.get( '/:id', InventoryController.get );
router.post( '/', InventoryController.insert );
router.put( '/:id', InventoryController.update );
router.delete( '/:id', InventoryController.delete );


module.exports = router;
