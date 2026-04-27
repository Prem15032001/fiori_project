sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel"
], (Controller,MessageBox,JSONModel) => {
    "use strict";

    return Controller.extend("com.sap.zproj4.controller.View1", {
        onInit() {
            var oData = {
                "name": "Prem",
                "enabled": true
            };
            var oModel = new JSONModel();
            oModel.setData(oData);
            this.getView().setModel(oModel);
        },
        onButtonPress : function(){
            //sap.m.MessageToast.show("Button Pressed");
            var value = this.byId('inp1').getValue();
            if(value!=''){
            MessageBox.show("You entered: " + value);
            }
            else{
                MessageBox.show('Submit button pressed');
            }
        },
        onChange : function(oEvent){
            var input = oEvent.getSource();
            if(input.getValue()<10){
                input.setValueState(sap.ui.core.ValueState.Error);
                input.setValueStateText("Value Must less then 10");
                
            }
            else{
                    input.setValueState(sap.ui.core.ValueState.None);
                }
        }
    });
});