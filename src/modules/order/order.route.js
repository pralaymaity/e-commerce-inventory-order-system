'use strict';
const OrderController = require( './order.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', OrderController.getAll );
router.get( '/:id', OrderController.get );
router.post( '/', OrderController.insert );
router.put( '/:id', OrderController.update );
router.delete( '/:id', OrderController.delete );


module.exports = router;
