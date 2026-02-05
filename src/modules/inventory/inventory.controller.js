'use strict';
const { CalmController } = require( '../../../system/core/CalmController' );
const { InventoryService } = require( './inventory.service' );
const { Inventory } = require( './inventory.model' );
const inventoryDTO = require( './inventory.dto' );
const autoBind = require( 'auto-bind' ),
    inventoryService = new InventoryService(
        new Inventory().getInstance()
    );

class InventoryController extends CalmController {

    constructor( service ) {
        super( service );
        this.dto = { ...this.dto, ...inventoryDTO };
        autoBind( this );
    }

}

module.exports = new InventoryController( inventoryService );
