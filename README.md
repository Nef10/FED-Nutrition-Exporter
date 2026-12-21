# FED Nutrition Exporter

A Safari extension that seamlessly integrates with the FEDFEDFED Nutrition website to export nutrition data directly to Foodnoms using Shortcuts.

## Status

> [!IMPORTANT]
> The new FED mobile app does now directly allow adding nutrition data to Apple Health, so this tool is no longer needed. Additionally, I no longer use Fed.
> Therefore, this project is archived.

## Overview

The FED Nutrition Exporter automatically detects when you're viewing nutrition charts on the FED Nutrition website and adds a  download button that triggers a Shortcut to export the data to Foodnoms.

## Installation

### Requirements

- macOS 10.14 or later
- Safari 14 or later
- Xcode 12 or later (for building from source)
- Shortcuts App
- Foodnoms App

### Building and Installing

1. Install the shortcut from [iCloud](https://www.icloud.com/shortcuts/15215d19275b4d07822ce9fd39b1da41) - make sure it is named `Download FED Nutrition Data`
2. Clone or download this project
3. Open the project in Xcode
4. Build the project
5. Run the app - this will install the Safari extension
6. Enable the extension in Safari

## Usage

1. **Navigate to a FED nutrition chart:**

   Open the FEDFEDFED website and navigate to the nutrition information of any meal. This will open an iFrame with an URL like this:
   ```
   https://nutrition.fedfedfed.com/#/chart/fedfedfed/12345
   ```

2. **Look for the blue download button** that appears in the top-right corner:
   ```
   📊 Download FED Nutrition Data
   ```

3. **Click the button**

   This will open a new tab in Safari with a URL like this to launch the Shortcut, passing in the nutrition data ID (12345 in this example):

   ```
   shortcuts://run-shortcut?name=Download%20FED%20Nutrition%20Data&input=12345
   ```

4. **Confirm Execution**

   Safari might ask you if you are ok with opening the Shortcuts app. Click ***Allow***.
