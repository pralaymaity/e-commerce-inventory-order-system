'use strict';
const { CalmController } = require( '../../../system/core/CalmController' );
const { OrderDetailService } = require( './order-detail.service' );
const { OrderDetail } = require( './order-detail.model' );
const orderDetailDTO = require( './order-detail.dto' );
const autoBind = require( 'auto-bind' ),
    orderDetailService = new OrderDetailService(
        new OrderDetail().getInstance()
    );

class OrderDetailController extends CalmController {

    constructor( service ) {
        super( service );
        this.dto = { ...this.dto, ...orderDetailDTO };
        autoBind( this );
    }

}

module.exports = new OrderDetailController( orderDetailService );
