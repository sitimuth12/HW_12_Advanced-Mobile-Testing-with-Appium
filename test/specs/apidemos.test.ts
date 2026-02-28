import { APIDemosActions } from "../actions/apidemos.action";

const apiDemosAction = new APIDemosActions();

describe("ApiDemos", async () => {
    it("Hello APIDemos", async () => {
        await apiDemosAction.waitForAppBtn();
        await apiDemosAction.clickAppBtn();
        await apiDemosAction.ClickAlertDialogsBtn();
        await apiDemosAction.ClickTextEntryDialogBtn();
        await apiDemosAction.fillNameField("TestingSiti");
        await apiDemosAction.fillPasswordField("Kepo");

        expect(await apiDemosAction.verifyNameField('TestingSiti')).toEqual(true);
        expect(await apiDemosAction.verifyPasswordField("Kepo")).toEqual(true);
    });
});