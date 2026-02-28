import { APIDemosPage } from "../pageobjects/apidemos.page";

export class APIDemosActions {
    async waitForAppBtn() {
        await APIDemosPage.appBtn().waitForDisplayed({ timeout: 5000 });
    }

    async clickAppBtn() {
        await APIDemosPage.appBtn().click();
    }

    async verifyAppBtn() {
        return await APIDemosPage.appBtn().isDisplayed();
    }

    async ClickAlertDialogsBtn() {
        await APIDemosPage.alertDialogsBtn().click();
    }

    async ClickTextEntryDialogBtn() {
        await APIDemosPage.textEntryDialogBtn().click();
    }

    async fillNameField(query: string) {
        await APIDemosPage.nameField().setValue(query);
    }

    async fillPasswordField(query: string) {
        await APIDemosPage.passwordField().setValue(query);
    } 

    // VERIFY NAME

    async verifyNameField(expected: string): Promise<boolean> {
    const actual = await APIDemosPage.nameField().getText();
    return actual === expected;
}

    // VERIFY PASSWORD VALID

    async verifyPasswordField(expectedPassword: string) {
        // Untuk field password Android, getText() akan mengembalikan karakter tersembunyi (misal: "••••")
        // Jadi kita cek panjangnya saja
        const text = await APIDemosPage.passwordField().getText();
        return text.length === expectedPassword.length;
    }

    // VERIFY PASSWORD TIDAK SAMA

    async verifyPasswordNotMatch(unexpectedPassword: string) {
        const text = await APIDemosPage.passwordField().getText();
        return text.length !== unexpectedPassword.length;
    }

}
