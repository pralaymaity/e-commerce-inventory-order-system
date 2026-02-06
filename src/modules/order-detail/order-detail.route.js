'use strict';
const OrderDetailController = require( './order-detail.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', OrderDetailController.getAll );
router.get( '/:id', OrderDetailController.get );
router.post( '/', OrderDetailController.insert );
router.put( '/:id', OrderDetailController.update );
router.delete( '/:id', OrderDetailController.delete );


module.exports = router;
