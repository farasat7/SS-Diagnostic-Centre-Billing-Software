S S DIAGNOSTIC CENTRE - WINDOWS DESKTOP APP SOURCE

WHAT THIS PACKAGE IS
This is the Windows desktop app project. It includes the billing interface, a branded app icon, a first-run administrator password screen, and an Electron/Windows installer configuration.

HOW TO BUILD THE WINDOWS INSTALLER
1. On a Windows 10/11 computer, install Node.js LTS from https://nodejs.org.
2. Extract this ZIP into a normal folder, for example Documents\SS Diagnostic Centre App.
3. Double-click BUILD_WINDOWS_INSTALLER.bat.
4. Keep the computer connected to the internet while it installs the Electron build tools.
5. When finished, open the dist folder. It should contain the Windows setup .exe.
6. Test the installer and app on a separate Windows account/computer before giving it to a customer.

FIRST RUN
The app asks the customer to create an administrator password (minimum 8 characters). That password is stored locally in the Windows app data folder. Do not lose it; this starter package does not include an in-app password reset workflow.

DATA / IMPORTANT LIMITATIONS
- Billing records remain in the app's local browser storage on that computer. They are not synced to other computers.
- Use Settings & Backup > Export Backup regularly and test restoring a backup.
- The app currently has a basic billing and test catalogue workflow. It is not a complete LIS: no lab result entry/report verification, barcode/sample tracking, multi-user roles, cloud sync, or automatic backup.
- Sample test prices are examples only. Configure and verify the lab's actual test names/prices before live use.
- Before commercial use with real patient data, arrange a security/privacy review and validate invoice, tax, retention and backup requirements for the lab's jurisdiction.
- This project is provided as an editable starter build, not a certified medical or accounting system.
