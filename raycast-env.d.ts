/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Search Behavior - Filter out non-user visible folders in ~/Library. This does not affect cloud storage folders (iCloud Drive, Dropbox, OneDrive, Google Drive) which will always be shown. */
  "filterLibraryFolders": boolean,
  /** Maximum Results - The maximum number of search results that Folder Search should return */
  "maxResults": string,
  /** Move Behavior - Open the destination folder after moving files. Disable this to keep your workflow uninterrupted. */
  "openFolderAfterMove": boolean,
  /** Plugins Enabled - Enables support for custom 'AppleScript' plugins in Folder Search. See README */
  "pluginsEnabled": boolean,
  /** Plugins Folder (Absolute Path) - The Folder in which your plugins, for Folder Search, are stored */
  "pluginsFolder": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search` command */
  export type Search = ExtensionPreferences & {}
  /** Preferences accessible in the `move` command */
  export type Move = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `search` command */
  export type Search = {}
  /** Arguments passed to the `move` command */
  export type Move = {}
}

