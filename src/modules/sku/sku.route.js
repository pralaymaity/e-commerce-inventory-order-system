'use strict';
const SkuController = require( './sku.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', SkuController.getAll );
router.get( '/:id', SkuController.get );
router.post( '/', SkuController.insert );
router.put( '/:id', SkuController.update );
router.delete( '/:id', SkuController.delete );


module.exports = router;
