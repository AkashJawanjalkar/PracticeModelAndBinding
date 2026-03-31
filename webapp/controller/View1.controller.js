

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/export/Spreadsheet",
    "sap/m/MessageToast"
], (Controller, JSONModel, Spreadsheet, MessageToast) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {

        onInit() {


            const oCustomerModel = new JSONModel({
                customerdata: []
            });
            this.getView().setModel(oCustomerModel, "customer");


            const oProductModel = new JSONModel({
                productData: []
            });
            this.getView().setModel(oProductModel, "product");

            const oOrders = new JSONModel({
                OrdersData: []

            });
            this.getView().setModel(oOrders, "Orders");


            const OEmployee = new JSONModel({
                employeeDtata: []
            });
            this.getView().setModel(OEmployee, "employees")


            const OShippers = new JSONModel({
                ShippersData: []
            });
            this.getView().setModel(OShippers, "Shippers")

            this._loadCustomers();
            this._loadProductsCount();
            this.onTilePressOrderscount();
            this.onLoadEmployeCount();
            this.onTilefirstloadShipperr();



        },

        _filterCustomersByCountry: function (sCountry) {
            var oCustomerModel = this.getView().getModel("customer");
            var aAllCustomers = oCustomerModel.getProperty("/customerdata");

            // Filter by country
            var aFiltered = aAllCustomers.filter(function (cust) {
                return cust.Country === sCountry;
            });


            oCustomerModel.setProperty("/filteredCustomerData", aFiltered);
            oCustomerModel.setProperty("/customerCount2", aFiltered.length);


            this._showTable("customer");
            this._showpanel("countrypanel");

            console.log("Filtered Customers:", aFiltered);
        },
        _calculateCountryCounts: function () {
            var oCustomerModel = this.getView().getModel("customer");
            var aAllCustomers = oCustomerModel.getProperty("/customerdata");

            var oCounts = {};

            aAllCustomers.forEach(function (cust) {
                var country = cust.Country;

                if (!oCounts[country]) {
                    oCounts[country] = 0;
                }
                oCounts[country]++;
            });

            // Model me store kar do
            oCustomerModel.setProperty("/countryCounts", oCounts);

            console.log("Country Counts:", oCounts);
        }
        ,



        _loadCustomers: function () {



            this._showTable("customer");
            this._showpanel("countrypanel");


            var oModel = this.getOwnerComponent().getModel();
            var that = this;
            //serviceUrl//
            const sUrl = oModel.sServiceUrl;
            console.log("service url--->", sUrl);

            oModel.read("/Customers", {
                success: function (oData) {


                    console.log("Customers Data:", oData.results);

                    that.getView()
                        .getModel("customer")
                        .setProperty("/customerdata", oData.results);

                    that.getView().getModel("customer").setProperty("/filteredCustomerData", oData.results);


                    that._calculateCountryCounts();


                    var iCount = oData.results.length;
                    console.log("Number of customer records:", iCount);


                    that.getView().getModel("customer").setProperty("/customerCount", iCount);
                    console.log("customer--->", iCount);
                },
                error: function (oError) {
                    console.error("Error:", oError);
                }


            });

        },

        onFilterCountry: function (oEvent) {

            var sCountry = oEvent.getSource().data("country");
            this._filterCustomersByCountry(sCountry);
        },




        _showTable: function (sTableId) {
            this.byId("customer").setVisible(false);

            this.byId("product").setVisible(false);
            this.byId("countrypanel").setVisible(false);
            this.byId("productpanel").setVisible(false);
            this.byId("Orders").setVisible(false);
            this.byId("Employee").setVisible(false);
            this.byId("shipper").setVisible(false);

            this.byId(sTableId).setVisible(true);

        },
        _showpanel: function (sPanelId) {
            this.byId("countrypanel").setVisible(false);
            this.byId("productpanel").setVisible(false);

            this.byId("Orderspanel").setVisible(false);
            this.byId("Employeespanel").setVisible(false);
            this.byId("Shipperpanel").setVisible(false);

            this.byId(sPanelId).setVisible(true);

        },


        onTilePresscategories:function(){
             this.byId("countrypanel").setVisible(false);
            this.byId("productpanel").setVisible(false);

            this.byId("Orderspanel").setVisible(false);
            this.byId("Employeespanel").setVisible(false);
            this.byId("Shipperpanel").setVisible(false);

            //table //
            this.byId("customer").setVisible(false);

            this.byId("product").setVisible(false);
            this.byId("countrypanel").setVisible(false);
            this.byId("productpanel").setVisible(false);
            this.byId("Orders").setVisible(false);
            this.byId("Employee").setVisible(false);
            this.byId("shipper").setVisible(false);

            this.byId(sTableId).setVisible(true);

           sap.m.MessageToast.show("Categories tab clicked");

        },







        onTilePressproduct: function () {

            this._showTable("product");
            this._showpanel("productpanel");

            var oProductModel = this.getView().getModel("product");
            var aData = oProductModel.getProperty("/productData");




            var oModel = this.getOwnerComponent().getModel();
            var that = this;

            oModel.read("/Products", {
                success: (oData) => {  // arrow function fixes 'this'
                    oProductModel.setProperty("/productData", oData.results);
                    console.log("ProductData:---->", oData.results);

                    // distinct product names
                    let pnameList = [...new Set(oData.results.map(i => i.ProductName))];
                    let finalProductList = pnameList.map(name => ({ code: name }));
                    finalProductList.unshift({ code: "All" });
                    //distinct product IDES
                    let pnameListID = [...new Set(oData.results.map(i => i.ProductID))];
                    let finalProductListID = pnameListID.map(name => ({ code: name }));
                    finalProductListID.unshift({ code: "All" });


                    this.getView().getModel("product").setProperty("/Productname", finalProductList);
                    console.log("ProductNames--->", finalProductList);

                    this.getView().getModel("product").setProperty("/ProductID", finalProductListID);
                    console.log("ProductNames--->", finalProductListID);

                },
                error: function (oError) {
                    console.log("Error:", oError);
                }
            });

        },
        _loadProductsCount: function () {
            var oModel = this.getOwnerComponent().getModel();
            var oProductModel = this.getView().getModel("product");
            var that = this;

            oModel.read("/Products", {
                success: function (oData) {
                    oProductModel.setProperty("/productData", oData.results);
                    oProductModel.setProperty("/filterProduct", oData.results)
                    oProductModel.setProperty("/productcount", oData.results.length);
                },
                error: function (oError) {
                    console.log("Error:", oError);
                }
            });
        },
        onProductSelect: function () {
            var oProductModel = this.getView().getModel("product");
            var aAllProducts = oProductModel.getProperty("/productData");

            const aKeys = this.byId("selectedkeyproduct").getSelectedKeys();
            console.log("Selected Product Keys -->", aKeys);

            let aFiltered;

            if (!aKeys || aKeys.length === 0) return;

            if (aKeys.includes("All")) {
                aFiltered = aAllProducts;
            } else {

                aFiltered = aAllProducts.filter(function (p) {
                    return aKeys.includes(p.ProductName);
                });
            }

            oProductModel.setProperty("/filterProduct", aFiltered);
            oProductModel.setProperty("/productcount", aFiltered.length);

            this._showTable("product");
            this._showpanel("productpanel");

            console.log("Filtered Products -->", aFiltered);
        },
        onProductSelectId: function () {
            var oModel = this.getView().getModel("product");
            var aAllProducts = oModel.getProperty("/productData");

            const sKey = this.byId("selectedkeyproductID").getSelectedKey();
            const nKey = Number(sKey);
            console.log("selectedID--->", nKey);

            let aFiltered;
            if (!sKey) return;

            if (sKey === "All" || !sKey) {
                aFiltered = aAllProducts;
            } else {
                aFiltered = aAllProducts.filter(function (p) {
                    return p.ProductID === nKey;
                });
            }

            oModel.setProperty("/filterProduct", aFiltered);

            this._showTable("product");
            this._showpanel("productpanel");

            console.log("Filtered Products -->", aFiltered);
        },
        // onExport: function () {

        //     var oModel = this.getView().getModel("customer");


        //     var aData = oModel.getProperty("/filteredCustomerData");


        //     if (!aData || aData.length === 0) {
        //         aData = oModel.getProperty("/customerdata");
        //     }

        //     if (!aData || aData.length === 0) {
        //         sap.m.MessageToast.show("No data to export");
        //         return;
        //     }

        //     var aColumns = [
        //         { label: "Customer ID", property: "CustomerID" },
        //         { label: "Company Name", property: "CompanyName" },
        //         { label: "Contact Name", property: "ContactName" },
        //         { label: "Country", property: "Country" }
        //     ];

        //     var oSettings = {
        //         workbook: { columns: aColumns },
        //         dataSource: aData,
        //         fileName: "Customers.xlsx"
        //     };

        //     var oSpreadsheet = new sap.ui.export.Spreadsheet(oSettings);
        //     oSpreadsheet.build().finally(function () {
        //         oSpreadsheet.destroy();
        //     });
        // }

        onExport: function () {

            var oCustomerModel = this.getView().getModel("customer");
            var oProductModel = this.getView().getModel("product");

            var aData = [];
            var aColumns = [];
            var sFileName = "";


            if (this.byId("customer").getVisible()) {


                aData = oCustomerModel.getProperty("/filteredCustomerData");

                if (!aData || aData.length === 0) {
                    aData = oCustomerModel.getProperty("/customerdata");
                }

                aColumns = [
                    { label: "Customer ID", property: "CustomerID" },
                    { label: "Company Name", property: "CompanyName" },
                    { label: "Contact Name", property: "ContactName" },
                    { label: "Country", property: "Country" }
                ];

                sFileName = "Customers.xlsx";

            } else if (this.byId("product").getVisible()) {


                aData = oProductModel.getProperty("/filterProduct");

                if (!aData || aData.length === 0) {
                    aData = oProductModel.getProperty("/productData");
                }

                aColumns = [
                    { label: "Product ID", property: "ProductID" },
                    { label: "Product Name", property: "ProductName" },
                    { label: "Quantity Per Unit", property: "QuantityPerUnit" },
                    { label: "Unit Price", property: "UnitPrice" }
                ];

                sFileName = "Products.xlsx";
            }


            if (!aData || aData.length === 0) {
                sap.m.MessageToast.show("No data to export");
                return;
            }


            var oSettings = {
                workbook: { columns: aColumns },
                dataSource: aData,
                fileName: sFileName
            };

            var oSpreadsheet = new sap.ui.export.Spreadsheet(oSettings);
            oSpreadsheet.build().finally(function () {
                oSpreadsheet.destroy();
            });
        },
        onpressDetails: function (oEvent) {

            var oContext = oEvent.getSource().getBindingContext("customer");
            var oData = oContext.getObject();

            console.log("Selected Row Data:", oData);


            var oModel = this.getView().getModel("customer");
            oModel.setProperty("/selectedCustomer", oData);


            this.byId("customerDialog").open();
        },
        onCloseDialog: function () {
            this.byId("customerDialog").close();
        },

        onpressDetailsproducts: function (oEvent) {

            var oContext = oEvent.getSource().getBindingContext("product");
            var oData = oContext.getObject();

            console.log("Selected Product:", oData);


            var oModel = this.getView().getModel("product");
            oModel.setProperty("/selectedProduct", oData);

            var oView = this.getView();


            if (!this._oProductDialog) {
                sap.ui.core.Fragment.load({
                    id: oView.getId(),
                    name: "project1.view.fragment.ProductDetails",
                    controller: this
                }).then(function (oDialog) {
                    this._oProductDialog = oDialog;
                    oView.addDependent(oDialog);
                    oDialog.open();
                }.bind(this));
            } else {
                this._oProductDialog.open();
            }
        },
        onCloseProductDialog: function () {
            this._oProductDialog.close();
        },



        onTilePressOrderscount: function () {


            var oModel = this.getOwnerComponent().getModel();
            var oEmployee = this.getView().getModel("Orders");
            oModel.read("/Orders", {
                success: function (OData) {
                    oEmployee.setProperty("/OrdersData", OData.results);
                    oEmployee.setProperty("/Ordersfilter", OData.results);
                    oEmployee.setProperty("/OrdersCount", OData.results.length);

                    console.log("Orders---->", OData.results);
                    console.log("filterOrders-->", OData.results);
                    console.log("filterOrderscount-->", OData.results.length);



                },
                error: function (OError) {
                    console.log("Error:", OError);
                }
            });
        },

        onTilePressOrders: function () {


            this._showTable("Orders");
            this._showpanel("Orderspanel");
            var oOrdersModel = this.getView().getModel("Orders");
            var aData = oOrdersModel.getProperty("/OrdersData");




            var oModel = this.getOwnerComponent().getModel();
            var that = this;

            oModel.read("/Orders", {
                success: (oData) => {  // arrow function fixes 'this'
                    oOrdersModel.setProperty("/OrdersData", oData.results);
                    console.log("OrdersData:---->", oData.results);




                    let OrdersListID = [...new Set(oData.results.map(i => i.OrderID))];
                    let finalOrdersListID = OrdersListID.map(name => ({ code: name }));
                    finalOrdersListID.unshift({ code: "All" });



                    this.getView().getModel("Orders").setProperty("/OrderID", finalOrdersListID);
                    console.log("ProductNames--->", finalOrdersListID);

                },
                error: function (oError) {
                    console.log("Error:", oError);
                }
            });

        },

        OnPressSelectedOrdersId: function () {
            var OModel = this.getView().getModel("Orders");
            var AllOrders = OModel.getProperty("/OrdersData");
            console.log("AllORDER-->", AllOrders);

            const skey = this.byId("OdersIDFilters").getSelectedKey();
            const nKey = Number(skey);
            console.log("selectedID--->", nKey);
            console.log("selected key of Order--->", skey);


            let aFiltered;
            if (!skey) return;

            if (skey === "All") {
                aFiltered = AllOrders;
            } else {
                aFiltered = AllOrders.filter(function (p) {
                    return p.OrderID === nKey;
                });
            }

            OModel.setProperty("/Ordersfilter", aFiltered);

            this._showTable("Orders");
            this._showpanel("Orderspanel");

            console.log("Filtered Orders -->", aFiltered);



        },

        onLoadEmployee: function () {


            this._showTable("Employee");
            this._showpanel("Employeespanel");






        },



        onLoadEmployeCount: function () {
            var oJsonModel = this.getView().getModel("employees");
            var oODataModel = this.getOwnerComponent().getModel();

            var aData = oJsonModel.getProperty("/filterEmployee");


            if (aData && aData.length > 0) {
                return;
            }

            oODataModel.read("/Employees", {
                success: function (oData) {
                    oJsonModel.setProperty("/filterEmployee", oData.results);
                    oJsonModel.setProperty("/EmployeeData", oData.results);
                    oJsonModel.setProperty("/Employecount", oData.results.length);

                    var aNames = oData.results.map(function (item) {

                        return { FirstName: item.FirstName };
                    });
                    aNames.unshift({ FirstName: "All" });

                    oJsonModel.setProperty("/EmployeeNames", aNames);
                }


            });


        },

        onLoadEmployeFilter: function (oEvent) {

            var skey = oEvent.getSource().getSelectedKey();
            console.log("selected employee --->", skey);

            var oModel = this.getView().getModel("employees");
            var aData = oModel.getProperty("/EmployeeData");


            var aFiltered;


            if (skey === "All" || !skey) {
                aFiltered = aData;
            } else {
                aFiltered = aData.filter(function (item) {
                    return item.FirstName === skey;
                });
            }

            oModel.setProperty("/filterEmployee", aFiltered);
            oModel.setProperty("/Employecount", aFiltered.length);
        },


        onTilefirstloadShipperr: function () {

            var oODataModel = this.getOwnerComponent().getModel();
            var oJsonModel = this.getView().getModel("Shippers");

            oODataModel.read("/Shippers", {
                success: function (OData) {

                    oJsonModel.setProperty("/ShippersData", OData.results);




                    this.OnTileShipperCount();

                }.bind(this),
                error: function (err) {
                    console.error("Error:", err);
                }
            });


        },

        onTilePressShipper: function () {
            this._showTable("shipper");
            this._showpanel("Shipperpanel");



            var oModel = this.getView().getModel("Shippers");
            var aShippers = oModel.getProperty("/ShippersData") || [];

            console.log("DATA --->", aShippers);


            oModel.setProperty("/filterShipper", aShippers);


            var aFilterData = this.getView().getModel().getProperty("/filterShipper");

            console.log("Shipper filter data --->", aFilterData);
        },
        OnTileShipperCount: function () {


            var oModel = this.getView().getModel("Shippers");
            var aShippers = oModel.getProperty("/ShippersData") || [];


            const count = aShippers.length;
            console.log("count ----->", count);

            oModel.setProperty("/ShippersCount", count);



        }















    });
});
