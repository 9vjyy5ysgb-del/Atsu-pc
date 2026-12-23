ATSU PC — Prototype v0.2

NEW IN VERSION 0.2
- Devices page for listing Windows laptops, Android phones, iPhones and other devices.
- Requires the user to confirm ownership or permission before adding a device.
- Device list is saved locally in this browser and can be removed.
- Clearly labels devices as awaiting owner setup; adding a device does not connect to it.

CURRENT FEATURES
- Responsive workspace interface for iPhone and desktop browsers.
- Local notes, file-name preview, calculator and text pad.
- Consent-based device inventory (local prototype only).

IMPORTANT LIMITATIONS
This is a front-end prototype, not a deployed native iPhone app or a live monitoring system.
It cannot silently connect to phones or computers. Each device must be enrolled or paired by
its owner or an authorised administrator, with the required operating-system permissions.
Live location, battery, storage, security alerts, app activity, remote screen viewing/control,
and file transfer are NOT implemented. They require platform-specific companion software,
secure authentication, encrypted communications, permission prompts and testing.
The local device list is not shared across phones or computers. Notes remain in this browser.
Selected files are not uploaded or synced.

HOW TO PREVIEW
1. Extract the ZIP.
2. Open index.html in a modern browser to preview.
3. For installable PWA behavior, host the folder on an HTTPS web host, open it in Safari on
iPhone, then use Share > Add to Home Screen. On Windows, use Edge or Chrome's install option.

NEXT DEVELOPMENT PHASE
1. Build secure account sign-in and device invitation/approval.
2. Build a Windows companion app with visible user approval and secure pairing.
3. Build Android companion functionality using Android's permitted APIs and runtime consent.
4. Use Apple's approved device-management and user-authorised capabilities for iPhone; iOS
   does not allow a general third-party app to freely inspect another iPhone.
5. Add encrypted remote access, device status, alerts and controlled file transfer.
6. Test and package native apps for supported platforms.
