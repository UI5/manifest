# Changelog
All notable changes to this project will be documented in this file.
This project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

<a name="Unreleased"></a>
## [Unreleased]

<a name="v2.14.1"></a>
## [v2.14.1] - 2026-12-07  (UI5 1.155)

### Added
- Exported TypeScript types `MappingFile`, `UI5VersionEntry` and `MaxSchemaVersion` for the UI5-to-manifest compatibility mapping in `mapping.json`, including optional legacy entries.

### Fixed
- Package entry points now reference `dist/index.js` and `dist/index.d.ts` for runtime imports and TypeScript declarations.

<a name="v2.14.0"></a>
## [v2.14.0] - 2026-11-12  (UI5 1.155)

### Deprecated
- sap.ovp: Deprecated `"auto"` value for `defaultSpan` property. The value is kept for backward compatibility but marked as deprecated.
  
### Added
- sap.card: Detailed MicroChart type definitions for `Line`, `Column`, `HarveyBall` and `Radial` charts, replacing the previous generic model. Each type now exposes its specific properties (for example `points`/`lines` for Line, `columns` for Column, `fraction`/`total` for HarveyBall, `percentage` for Radial).
- sap.card: New property `size` on the `Bullet` MicroChart.
- sap.card: Description for the Analytical content `actionableArea` property.

### Changed
- sap.card: Removed the `[Experimental]` marker from the Analytical content `chartProperties` and from the header `MicroChart` (`chart`).

<a name="v2.13.1"></a>
## [v2.13.1] - 2026-10-15  (UI5 1.154)

<a name="v2.13.0"></a>
## [v2.13.0] - 2026-10-14  (UI5 1.154)

<a name="v2.12.0"></a>
## [v2.12.0] - 2026-09-07  (UI5 1.152)

### Changed
- sap.card: Several experimental features are now stable. Removed the `[Experimental]` marker from `helpId`, `maxItems`, footer `visibility`, header `titleMaxLines`/`subTitleMaxLines`/`detailsMaxLines`/`wrappingType`/`info`, object group `titleMaxLines`/`labelWrapping`/`alignment`/`itemsLayout`, object item icon `size`, `extension`, ComboBox filter and `actionsStripItem` binding info.
- sap.card: Default value of object group `labelWrapping` changed from `false` to `true`.
- sap.card: Marked SAP Analytics Cloud content as `[RESTRICTED]`.

<a name="v2.11.0"></a>
## [v2.11.0] - 2026-07-23  (UI5 1.151)

### Added
- sap.fe.mobile: New namespace for Fiori Elements Mobile configurations. Includes property `enableMobileExperience` to enable Fiori Elements mobile phone optimizations for the application.
- sap.card: New property `badges` to display one or more badges on the card that attract user attention, such as 'New' or 'Updated' indicators. Each badge supports `text`, `icon`, `state`, `visible`, `visibilityMode` and `announcementText`.
- sap.card: New property `valueEntries` on object card group items. Defines an array of value objects, each with its own `value`, `tooltip`, `actions`, `visible` and `maxLines`. Takes precedence over `value` when both are provided. Works only with items of the type 'Default'.

<a name="v2.10.0"></a>
## [v2.10.0] - 2026-06-25  (UI5 1.150)

### Added
- sap.card: New property `ignoreBinding` on configuration parameters. When set to `true`, the parameter value is taken verbatim and is not processed as a binding expression. Useful for values that contain literal curly braces, e.g. stringified JSON.
- sap.card: New property `itemsLayout` for object card group. Defines how the items inside the group are laid out. \"Vertical\" stacks each label/value pair on its own row (default). \"Horizontal\" arranges the pairs side by side and wraps them onto multiple rows when there is not enough width.

<a name="v2.9.0"></a>
## [v2.9.0] - 2026-06-11  (UI5 1.149)

### Added
- sap.ovp: Added `controlConfiguration` property to support V4 filter field configurations via annotation path, including `defaultValues` and `operatorConfiguration`

<a name="v2.8.0"></a>
 ## [v2.8.0] - 2026-05-04  (UI5 1.148)

### Added
- sap.card: New property `showSeparator` in footer to visually separate the footer from the card content area

### Changed
- sap.card: Moved `customSettings` property and updated description to reflect Mobile SDK usage

<a name="v2.7.0"></a>
## [v2.7.0] - 2026-04-08  (UI5 1.147)

### Added
- sap.card: New Table Popin behaviour. It is controlled by properties `autoPopinMode, hiddenInPopin, popinLayout` and `importance`
- sap.card: Option to show the navigation indicator for list and table. Controlled by property `navigationArrow`
- sap.card: Restricted `customSettings` which can be used by the host environment.
- sap.ovp: Introduced a new configuration flag, `enableTextWrapping`, in the card manifest for Table and List Cards in the Overview Page (OVP)
- sap.cloud: Added `backgroundImageRelativeToComponent` property provides the background image for a custom tile visualization. The URL of the image must be relative to the location of the component.js file.

### Added
- sap.ovp: Added `controlConfiguration` property to support V4 filter field configurations via annotation path, including `defaultValues` and `operatorConfiguration`

<a name="v2.6.0"></a>
## [v2.6.0] - 2026-03-11  (UI5 1.146)

### Added
- sap.card: New RadioButtonGroup field in Object cards

<a name="v2.5.0"></a>
## [v2.5.0] - 2026-02-12  (UI5 1.145)

### Added
- sap.card: new property "inverted" in ContentType.Table.Column which shows an inverted object status
- sap.card: new property "preferIcon" for "actionsStripItem" which is used to determine if icon only button is shown when not in overflow

### Changed
- sap.card: fix type of "filters" properties inside "configuration"

<a name="v2.4.0"></a>
## [v2.4.0] - 2026-01-12  (UI5 1.144)

### Added
- sap.card: new property "tooltips" which can be used to visualize the tooltips that are generated by Viz charts.

<a name="v2.3.1"></a>
## [v2.3.1] - 2025-12-09  (UI5 1.142)

### Added
- sap.app: new value "4.01" for setting/odataVersion added

<a name="v2.3.0"></a>
## [v2.3.0] - 2025-12-08  (UI5 1.142)

### Changed
- sap.ovp: "fixed" value in the "containerLayout" property is deprecated. This will indicate to developers that they should no longer use the "fixed" option and "resizable" layout will be selected by default. Default layout for the 'containerLayout' will be 'resizable'.

<a name="v2.2.0"></a>
## [v2.2.0] - 2025-12-08  (UI5 1.141)

### Added
- sap.card: New property "configuration/childCards" which holds a list of Configuration.ChildCard which represents a child card that can be opened from the main card
- sap.card: New property "showCardActionParameters/childCardKey" to refer to a child card which to be shown
- sap.card: New property "header/icon/state" which can be used to apply semantic state to the icon in the header

### Changed
- sap.card: Added valiadtion for allowed combinations of "header/icon" properties
- sap.card: Deprecated property "showCardActionParameters/manifest". Use "showCardActionParameters/childCardKey" instead.

<a name="v2.1.1"></a>
## [v2.1.1] - 2025-12-08  (UI5 1.140)

### Added
- sap.card: Added new property "useMainDestinations"

<a name="v2.1.0"></a>
## [v2.1.0] - 2025-09-12  (UI5 1.139)

### Added
- sap.card: Added new property "header/subtitle"
- sap.card: Added new property "overflow/subtitle" in an object content item of type "Image"
- sap.card: Added option for "actions" for all elements of type "status"

### Changed
- sap.card: Deprecated property "header/subTitle" (with capital T)
- sap.card: Deprecated property "overflow/subTitle" (with capital T) in an object content item of type "Image"

<a name="v1.77.0"></a>
## [v1.77.0] - 2025-08-04  (UI5 1.139)

### Added
- sap.flp: new property "vizOptions" has been added to provide more options for tile sizes. Only needed for declaration of custom Fiori launchpad tiles.
- sap.ui5/flexBundle: new property explicitly flagging if a flexibility-bundle.json is part of the built application.

<a name="v2.0.0"></a>
## [v2.0.0] - 2025-04-30  (UI5 1.136)

### Removed
- sap.ui5/resources:
	- `js` property: removed. Only `css` is a valid resource.
- sap.ui5/rootView:
	- `async` property: removed
	- `type` property: Removed "HTML", "JS", "Template", "JSON" from possible values
- sap.ui5/routing:
	- config: async property removed
	- targets: Removed legacy options, e.g., viewName, viewId, viewPath. Use options without the "view" prefix instead.
- sap.ovp: Removed Deprecated property globalFilterEntityType, globalFilterEntitySet should be used instead.
- sap.ovp/cards: Removed deprecated property sequencePos.
- sap.card: Remove all properties which are marked as deprecated. Some of the properties will continue to work in the runtime, but should not be used anymore.
- sap.card: Remove option for "service" in "data" and "actions" section which was never published
- sap.flp/origin: has been removed, as it is not used anymore
- sap.flp/tileSize: has been removed in favor of sap.flp/vizOptions/displayFormats

### Changed
- sap.ovp/cards/settings: Corrected location for "tabs" property configuration.
- sap.flp/type: is optional, defaults to "application"

### Added
- sap.card/header: Added new section "infoSection".
- sap.card/configuration: Added new property "placeholder" for DateRange filter.

<a name="v1.72.3"></a>
## [v1.72.3] - 2025-03-21  (UI5 1.135)

### Added
- sap.ui5/commands: added new "ref" property to reference SAP standardized command and a "description" property to provide a translatable text for describing the command.

<a name="v1.71.0"></a>
## [v1.71.0] - 2025-03-06  (UI5 1.134)

### Added
- sap.card: new property "configuration/loadingPlaceholders/delay". Allows to control the delay of the loading placeholders for the whole card.

<a name="v1.70.1"></a>
## [v1.70.1] - 2025-02-12 (UI5 1.133)

### Changed
- sap.ui5: add support for legacy (e.g. viewPath) and new options (e.g. path) in routing config when flex enabled.

<a name="v1.70.0"></a>
## [v1.70.0] - 2025-02-10 (UI5 1.133)

### Added
- sap.card: new property "closeButton" for footer. Allows to control the visibility of the close button which appears in the card footer. Replaces the property "closeButton" from the header section.

### Changed
- sap.card: deprecated property "closeButton" for header. Replaced by the property "closeButton" in the footer.

<a name="v1.69.0"></a>
## [v1.69.0] - 2025-01-10

### Added
- New property “group” for ComboBox filter. This allows to group the items inside the ComboBox.

### Changed
- Renamed property “allowfullscreen” to “allowFullscreen” for WebPage card. The old property is still usable, but is deprecated.

<a name="v1.68.0"></a>
## [v1.68.0] - 2024-11-14

<a name="v1.67.2"></a>
## [v1.67.2] - 2024-11-04

<a name="v1.67.1"></a>
## [v1.67.1] - 2024-10-18

<a name="v1.67.0"></a>
## [v1.67.0] - 2024-09-19

<a name="v1.66.0"></a>
## [v1.66.0] - 2024-06-27

<a name="v1.65.1"></a>
## [v1.65.1] - 2024-05-06

<a name="v1.64.1"></a>
## [v1.64.1] - 2024-05-06

<a name="v1.65.0"></a>
## [v1.65.0] - 2024-05-02

<a name="v1.64.0"></a>
## [v1.64.0] - 2024-04-08

<a name="v1.63.0"></a>
## [v1.63.0] - 2024-03-07

<a name="v1.62.1"></a>
## [v1.62.1] - 2024-02-12

<a name="v1.62.0"></a>
## [v1.62.0] - 2024-02-12

<a name="v1.61.1"></a>
## [v1.61.1] - 2024-02-09

<a name="v1.60.0"></a>
## [v1.60.0] - 2023-09-22

<a name="v1.59.0"></a>
## [v1.59.0] - 2023-08-28

<a name="v1.57.0"></a>
## [v1.57.0] - 2023-07-27

<a name="v1.56.0"></a>
## [v1.56.0] - 2023-06-29

<a name="v1.55.0"></a>
## [v1.55.0] - 2023-06-01

<a name="v1.54.0"></a>
## [v1.54.0] - 2023-05-05

<a name="v1.53.1"></a>
## [v1.53.1] - 2023-04-05

<a name="v1.53.0"></a>
## [v1.53.0] - 2023-04-05

<a name="v1.52.1"></a>
## [v1.52.1] - 2023-03-08

<a name="v1.52.0"></a>
## [v1.52.0] - 2023-02-09

<a name="v1.51.0"></a>
## [v1.51.0] - 2023-01-12

<a name="v1.49.2"></a>
## [v1.49.2] - 2022-11-29

<a name="v1.49.1"></a>
## [v1.49.1] - 2022-11-21

<a name="v1.49.0"></a>
## [v1.49.0] - 2022-11-18

<a name="v1.48.1"></a>
## v1.48.1 - 2022-11-10

[Unreleased]: https://github.com/UI5/manifest/compare/v2.14.1...HEAD
[v2.14.1]: https://github.com/UI5/manifest/compare/v2.14.0...v2.14.1
[v2.14.0]: https://github.com/UI5/manifest/compare/v2.13.1...v2.14.0
[v2.13.1]: https://github.com/UI5/manifest/compare/v2.13.0...v2.13.1
[v2.13.0]: https://github.com/UI5/manifest/compare/v2.12.0...v2.13.0
[v2.12.0]: https://github.com/UI5/manifest/compare/v2.11.0...v2.12.0
[v2.11.0]: https://github.com/UI5/manifest/compare/v2.10.0...v2.11.0
[v2.10.0]: https://github.com/UI5/manifest/compare/v2.9.0...v2.10.0
[v2.9.0]: https://github.com/UI5/manifest/compare/v2.8.0...v2.9.0
[v2.8.0]: https://github.com/UI5/manifest/compare/v2.7.0...v2.8.0
[v2.7.0]: https://github.com/UI5/manifest/compare/v2.6.0...v2.7.0
[v2.6.0]: https://github.com/UI5/manifest/compare/v2.5.0...v2.6.0
[v2.5.0]: https://github.com/UI5/manifest/compare/v2.4.0...v2.5.0
[v2.4.0]: https://github.com/UI5/manifest/compare/v2.3.1...v2.4.0
[v2.3.1]: https://github.com/UI5/manifest/compare/v2.3.0...v2.3.1
[v2.3.0]: https://github.com/UI5/manifest/compare/v2.2.0...v2.3.0
[v2.2.0]: https://github.com/UI5/manifest/compare/v2.1.1...v2.2.0
[v2.1.1]: https://github.com/UI5/manifest/compare/v2.1.0...v2.1.1
[v2.1.0]: https://github.com/UI5/manifest/compare/v1.77.0...v2.1.0
[v1.77.0]: https://github.com/UI5/manifest/compare/v1.76.0...v1.77.0
[v1.76.0]: https://github.com/UI5/manifest/compare/v1.75.1...v1.76.0
[v1.75.1]: https://github.com/UI5/manifest/compare/v1.73.1...v1.75.1
[v1.73.1]: https://github.com/UI5/manifest/compare/v1.72.3...v1.73.1
[v1.72.3]: https://github.com/UI5/manifest/compare/v1.71.0...v1.72.3
[v1.71.0]: https://github.com/UI5/manifest/compare/v1.70.1...v1.71.0
[v1.70.1]: https://github.com/UI5/manifest/compare/v1.70.0...v1.70.1
[v1.70.0]: https://github.com/UI5/manifest/compare/v1.69.0...v1.70.0
[v1.69.0]: https://github.com/UI5/manifest/compare/v1.68.0...v1.69.0
[v1.68.0]: https://github.com/UI5/manifest/compare/v1.67.2...v1.68.0
[v1.67.2]: https://github.com/UI5/manifest/compare/v1.67.1...v1.67.2
[v1.67.1]: https://github.com/UI5/manifest/compare/v1.67.0...v1.67.1
[v1.67.0]: https://github.com/UI5/manifest/compare/v1.66.0...v1.67.0
[v1.66.0]: https://github.com/UI5/manifest/compare/v1.65.1...v1.66.0
[v1.65.1]: https://github.com/UI5/manifest/compare/v1.64.1...v1.65.1
[v1.64.1]: https://github.com/UI5/manifest/compare/v1.65.0...v1.64.1
[v1.65.0]: https://github.com/UI5/manifest/compare/v1.64.0...v1.65.0
[v1.64.0]: https://github.com/UI5/manifest/compare/v1.63.0...v1.64.0
[v1.63.0]: https://github.com/UI5/manifest/compare/v1.62.1...v1.63.0
[v1.62.1]: https://github.com/UI5/manifest/compare/v1.62.0...v1.62.1
[v1.62.0]: https://github.com/UI5/manifest/compare/v1.61.1...v1.62.0
[v1.61.1]: https://github.com/UI5/manifest/compare/v1.60.0...v1.61.1
[v1.60.0]: https://github.com/UI5/manifest/compare/v1.59.0...v1.60.0
[v1.59.0]: https://github.com/UI5/manifest/compare/v1.57.0...v1.59.0
[v1.57.0]: https://github.com/UI5/manifest/compare/v1.56.0...v1.57.0
[v1.56.0]: https://github.com/UI5/manifest/compare/v1.55.0...v1.56.0
[v1.55.0]: https://github.com/UI5/manifest/compare/v1.54.0...v1.55.0
[v1.54.0]: https://github.com/UI5/manifest/compare/v1.53.1...v1.54.0
[v1.53.1]: https://github.com/UI5/manifest/compare/v1.53.0...v1.53.1
[v1.53.0]: https://github.com/UI5/manifest/compare/v1.52.1...v1.53.0
[v1.52.1]: https://github.com/UI5/manifest/compare/v1.52.0...v1.52.1
[v1.52.0]: https://github.com/UI5/manifest/compare/v1.51.0...v1.52.0
[v1.51.0]: https://github.com/UI5/manifest/compare/v1.49.2...v1.51.0
[v1.49.2]: https://github.com/UI5/manifest/compare/v1.49.1...v1.49.2
[v1.49.1]: https://github.com/UI5/manifest/compare/v1.49.0...v1.49.1
[v1.49.0]: https://github.com/UI5/manifest/compare/v1.48.1...v1.49.0
