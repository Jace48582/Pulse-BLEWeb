# Pulse BLEWeb

**An independent, browser-based Bluetooth Low Energy controller for Pulsetto devices.**

Pulse BLEWeb is a free, open-source web application that provides an alternative browser-based interface for communicating with compatible Pulsetto devices over Bluetooth Low Energy (BLE).

The project is designed to provide device connectivity and control directly through a web browser, without requiring a separate native application.

## Live Website

**[https://pulse-bleweb.netlify.app](https://pulse-bleweb.netlify.app)**


## Features

- **Browser-based:** Access the application through a web browser.
- **Bluetooth Low Energy:** Communicate with compatible devices using Web Bluetooth.
- **Offline availability:** The application caches its page and required application resources in the browser, allowing it to be reopened after the initial visit without an internet connection.
- **Open Source:** Source code is publicly available for inspection, modification, and contribution.
- **Unofficial:** Independently developed and maintained, without affiliation with the device manufacturer.

## Access

The application is designed to run in a compatible web browser.

Web Bluetooth requires a secure context (HTTPS for hosted websites, or localhost during development) and explicit browser permission to access Bluetooth devices.

Browser support is limited and varies by browser and operating system. See the [Web Bluetooth browser compatibility information](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API#browser_compatibility).

## Offline Use

Pulse BLEWeb caches its application page and the resources needed to load the interface in your browser's cache. After the application has been opened successfully while online and its resources have been cached, the page can be reopened without an internet connection. This is intended to make the interface available when an internet connection is unavailable.

Bluetooth communication takes place locally between the browser and the device. An internet connection is not required for the BLE connection itself, but you still need a compatible browser, Bluetooth enabled on your computer or device, the compatible Pulsetto device nearby and powered on, and any required browser permissions. Offline caching does not guarantee that every browser or device configuration will support offline use or Bluetooth connectivity.

The browser controls the cache and may remove it when site data is cleared, storage is reclaimed, or private/incognito browsing is used. Open the website while online again if the application cache has been removed or the page does not load as expected.

## Compatibility

This project is intended for compatible Pulsetto Bluetooth Low Energy devices.

Compatibility may vary depending on device model, firmware version, browser, and operating system. Compatibility with every device or configuration is not guaranteed.

## Acknowledgements

Special thanks to **[Juraj Bednar](https://github.com/jooray)** for his reverse-engineering research and documentation of the Pulsetto Bluetooth Low Energy protocol.

His work provided the technical reference used during the development of this browser-based application.

Related projects and documentation:

- [PulseLibre – Mobile Application](https://github.com/jooray/PulseLibre)
- [Pulse-Libre Desktop Application](https://github.com/jooray/pulse-libre-desktop)
- [Pulsetto BLE Protocol Documentation](https://github.com/jooray/pulse-libre-desktop/blob/main/docs/PULSETTO_PROTOCOL.md)

This project is an independent web-based implementation and is not a fork of either application.

Credit for the original reverse-engineering research belongs to Juraj Bednar.

## 100% AI-Coded

The website's application code was generated entirely by AI coding tools. Human input was used to provide instructions, requirements, and project direction; the application code itself was written by AI. Publicly available Pulsetto protocol research was provided as technical context.

AI-generated code may contain errors, omissions, security vulnerabilities, or unexpected behavior. The implementation should not be assumed to have undergone a formal security, functionality, or safety audit. Users and contributors should review the code and assess its suitability before use.

## Safety Notice

**Use entirely at your own risk.**

This software communicates with physical Bluetooth hardware. Software bugs, communication failures, or unintended commands may result in unexpected device behavior, property damage, or personal injury.

This application is not a medical device, does not provide medical advice, and is not a replacement for the manufacturer's official application, instructions, or safety guidance.

Pulsetto's manufacturer specifies that its devices are intended for adults aged 18 and over. Its safety information also states that safety and efficacy have not been evaluated for pediatric users.

Users are responsible for reviewing and following the manufacturer's instructions, contraindications, age restrictions, and safety warnings.

The software is provided free of charge, without guarantees of reliability, compatibility, or suitability for any particular purpose.

## Independence and Trademarks

Pulse BLEWeb is an independent, unofficial project. It is not affiliated with, endorsed by, sponsored by, or associated with UAB Pulsetto or any manufacturer of compatible hardware.

The name **Pulsetto** is used solely to identify compatible hardware. All trademarks, product names, and logos remain the property of their respective owners.

## License

This project is released under the **MIT License**. See the [LICENSE](LICENSE) file for details.

The license applies to project materials that are available for licensing under it. Third-party libraries, dependencies, and assets remain subject to their respective licenses.

## Contributions

Contributions, suggestions, and bug reports are welcome.

Feel free to open an issue or submit a pull request through GitHub.
