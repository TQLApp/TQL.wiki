This page describes all pages where TQL stores data on the users machine. When the name contains the `ENV` environment variable, it's replaced by the name of the environment, or stripped. The default folder name is called "TQL" and the folder for e.g. the Debug environment is called "TQL - Debug".

# File storage

The installer installs binaries into `%LOCALAPPDATA%\Programs\TQL`. This location is not edited by the app at runtime and is wholly owned by the installer.

The app manages two sets of files. Binaries and cache data is stored in `%LOCALAPPDATA%\TQL - %ENV%`. Every environment has its own copy.

Runtime data is stores in `%APPDATA%\TQL - %ENV%`.

# Registry storage

All registry data is stored under `Computer\HKEY_CURRENT_USER\Software\TQL - %ENV%`.