'use strict';
const ProductController = require( './product.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);


router.get( '/total-stock', ProductController.totalStockPerProduct );
router.post( '/', ProductController.productCreate );
router.get( '/', ProductController.getAll );
router.get( '/:id', ProductController.get );
router.post( '/', ProductController.insert );
router.put( '/:id', ProductController.update );
router.delete( '/:id', ProductController.delete );


module.exports = router;
