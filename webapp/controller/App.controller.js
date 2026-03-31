sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("project1.controller.App", {
      onInit() {
 var oModel = this.getOwnerComponent().getModel();

        // ✅ Customers data read
        oModel.read("/Customers", {
            success: function (oData) {
                console.log("Customers Data:", oData.results);
            },
            error: function (oError) {
                console.error("Error:", oError);
            }
        });

        

        
       

      }
  });
});
