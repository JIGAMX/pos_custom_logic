/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { AlertDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { _t } from "@web/core/l10n/translation";

patch(ProductScreen.prototype, {
    async onValidateClient() {
        const order = this.pos.get_order();
        const partner = order ? order.get_partner() : null;

        if (!partner) {
            return this.dialog.add(AlertDialog, {
                title: _t("Missing Customer"),
                body: _t("Debe seleccionar un cliente"),
            });
        }

        if (!partner.email) {
            return this.dialog.add(AlertDialog, {
                title: _t("Missing Email"),
                body: _t("El cliente %s no tiene email", partner.name),
            });
        }

        return this.dialog.add(AlertDialog, {
            title: _t("Customer Validated"),
            body: _t("Cliente validado correctamente"),
        });
    },
});
