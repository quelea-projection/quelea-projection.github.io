# Installation instructions

Quelea runs on Windows, macOS and Linux. For help with installation, visit the [Quelea forum](https://quelea.discourse.group/).

## System requirements

We recommend at least 4 GB of RAM, 5 GB of free disk space and a computer with two display outputs. A third display output is needed if you want a separate stage view. An SSD can improve startup times.

## Windows

Download the Windows x64 installer from the [Quelea downloads page](https://quelea.org/) or the [GitHub releases page](https://github.com/quelea-projection/Quelea/releases). Run the installer and follow its instructions.

## macOS

Download the Mac archive from the downloads page, extract it, and drag Quelea into your Applications folder.

If the system warns about the file being damaged, run this command in the Terminal first and then you will be able to start Quelea.

```sh
xattr -dr com.apple.quarantine /Applications/Quelea.app
```

## Linux

### Snap

Install [snapd](https://snapcraft.io/docs/installing-snapd) if it is not already available, then run:

```sh
sudo snap install quelea
```

To try the latest development build instead, use `sudo snap install --edge quelea`. Development builds are not fully tested and should not be used in production.

### Flatpak

Quelea is also available on [Flathub](https://flathub.org/en/apps/org.quelea.Quelea). Follow the Flathub instructions for your distribution to install it.

### Cross-platform installer

The cross-platform installer requires Java. Quelea 2027.0 is built for Java 25; the old Java 8 instructions do not apply. Download the installer from the [releases page](https://github.com/quelea-projection/Quelea/releases), check your Java installation with `java -version`, and run the installer with:

```sh
java -jar quelea-2027.0-crossplatform-install.jar
```

Use the actual filename if you downloaded a differently named build.
