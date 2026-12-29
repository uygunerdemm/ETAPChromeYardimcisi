# ETAP Chrome Helper

🇹🇷 [Türkçe](README.md) | 🇬🇧 **English**

Version 1.0.0 · [GPL-3.0-only](LICENSE)

ETAP Chrome Helper is an open-source Chrome extension designed to make selecting, adjusting and copying text on web pages in Google Chrome easier on interactive whiteboards using touch input.

For this first public release, the DEB package version has been updated to **1.0.0**. The signed Chrome extension retains its internal version **0.2.12** and existing name **Chrome Metin Seçimi** (Chrome Text Selection); its identity, signature and functionality are unchanged. The extension interface and in-app guidance are currently in Turkish.

## 📥 Download and Installation

[![Download DEB](https://img.shields.io/badge/Download%20DEB-v1.0.0-blue?style=for-the-badge&logo=debian)](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)

- [chrome-metin-secimi_1.0.0_all.deb](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)
- [SHA256SUMS](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/SHA256SUMS)
- [All releases](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases)

Double-click the downloaded DEB to install it using the graphical package manager. Alternatively, open a terminal in the directory containing the file and run:

```bash
sudo apt install ./chrome-metin-secimi_1.0.0_all.deb
```

To verify the downloaded package, place the `SHA256SUMS` file in the same directory as the DEB and run:

```bash
sha256sum -c SHA256SUMS
```

Follow the post-installation notification and restart the whiteboard. Choosing **Yeniden başlat** (Restart) requests a system reboot after the package manager finishes. **Tamam** (OK) does not initiate a reboot. If no desktop session is active, the notification is prepared for the next desktop login.

Obtain the required permission before installing on a managed device. The package registers a signed extension using Google Chrome's local external extension directory. The Chrome version, organizational policies and browser settings may require user approval or prevent installation.

## ✨ Features

- Select text on web pages by dragging a finger.
- Adjust the selection using large **Baş** (Start) and **Son** (End) handles.
- Copy selected text to the clipboard.
- Movable action panel, hidden during normal browsing.
- Exit selection mode with the toolbar icon, **Vazgeç** (Cancel), or **Esc**.
- Offline use on local HTML files where Chrome permits it.
- Turkish usage guidance and troubleshooting pages within the extension.

## 🖥️ System Requirements

- Pardus ETAP or a compatible Debian-based Linux distribution.
- Google Chrome with Manifest V3 support.
- Package dependencies: `python3`, `zenity`, `systemd`.
- A graphical desktop session and touchscreen for interactive whiteboard use.

Although the package architecture is `all`, compatibility depends on the installed Google Chrome version, distribution, and device configuration. Installation requires administrative privileges. This release is not packaged for Windows or macOS. No separate application menu shortcut is created.

## 📖 Usage

1. Open a web page containing text in Google Chrome.
2. Tap the **C** icon for Chrome Metin Seçimi in the toolbar. If it is not visible, pin the extension from the puzzle-piece Extensions menu.
3. Drag your finger from the beginning to the end of the desired text without lifting it.
4. If needed, drag the **Baş** (Start) and **Son** (End) handles to refine the selection.
5. Tap **Seçimi kopyala** (Copy selection), then paste the text where needed.
6. To leave without copying, use **Vazgeç** (Cancel), the extension icon, or the **Esc** key.

Move the action panel by dragging **Beni taşı** (Move me). Use the **i** button to open the information page. Dragging selects text while selection mode is active; exit selection mode to return to normal scrolling.

![Example of text selection](extension/images/kullanim.png)

### Local HTML files

For local HTML files, enable **Extensions → Manage extensions → Chrome Metin Seçimi → Details → Allow access to file URLs** in Chrome and refresh the relevant page. This permission is not required for normal web pages.

### Uninstall

```bash
sudo apt remove chrome-metin-secimi
```

Restart Chrome and check the extension status. Local extension state and notification records in user profiles may remain.

## 🔒 Privacy and Permissions

The Manifest V3 extension requests `activeTab`, `scripting`, `clipboardWrite`, and `storage`. Selection runs on the relevant tab when the user activates the extension's toolbar icon. Selected text is written to the clipboard at the user's request. The extension may retain version and diagnostic error information in local storage. No remote data transmission or telemetry feature was found in the reviewed source.

The DEB package adds a system-wide external extension registration file and an automatic-startup notification entry. The post-installation dialog runs in the user session; a reboot is requested if the user selects that option.

## 🛠️ Source Code and Package Building

- `extension/`: Chrome extension source code and images.
- `package/`: Debian package file hierarchy, installation/removal scripts and original signed CRX.
- `build.sh`: Script that checks source files against the signed CRX and builds the Debian package.

On a Debian-based system with Python 3 and `dpkg-deb`, run from this repository:

```bash
sh build.sh
```

The resulting package is placed in `dist/`. This process reuses the existing signed CRX; it does not sign the extension again. The script stops if the CRX and `extension/` contents differ. The signing private key is not published, so modified extension sources must be signed again before packaging. A different signing key changes the extension ID; the external extension registration file must be updated accordingly. The rebuilt DEB is not guaranteed to be byte-for-byte identical to the original release asset.

## ⚠️ Known Limitations and Test Status

- PDFs opened in Chrome's PDF viewer and special Chrome pages (settings, new tab, connection errors, etc.) are not supported.
- Text selection behavior may vary for frames and custom website interfaces.
- Local HTML files require the file access permission described above.
- Browser or organization policies may restrict installing extensions outside the Chrome Web Store.
- Package and CRX archive integrity, source files and script syntax were checked statically for publication. Installation and runtime behavior were not tested on a physical ETAP whiteboard. The original bundled `KULLANIM.txt` bears an older 0.2.5 heading; only the DEB package version was changed for 1.0.0; the original data archive was preserved intact.

## 📄 License

The project's original source code and documentation are provided under the [GNU General Public License, version 3 only (GPL-3.0-only)](LICENSE). See [NOTICES.md](NOTICES.md) for third-party notices.

## 💬 Feedback

Report issues and share suggestions in the [Issues](https://github.com/uygunerdemm/ETAPChromeYardimcisi/issues) section.

**Developer:** Erdem Uygun ([@uygunerdemm](https://github.com/uygunerdemm))

Artificial intelligence assistance was used in the development of this project.
