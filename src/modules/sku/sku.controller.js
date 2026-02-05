'use strict';
const { CalmController } = require( '../../../system/core/CalmController' );
const { SkuService } = require( './sku.service' );
const { Sku } = require( './sku.model' );
const skuDTO = require( './sku.dto' );
const autoBind = require( 'auto-bind' ),
    skuService = new SkuService(
        new Sku().getInstance()
    );

class SkuController extends CalmController {

    constructor( service ) {
        super( service );
        this.dto = { ...this.dto, ...skuDTO };
        autoBind( this );
    }

}

module.exports = new SkuController( skuService );
