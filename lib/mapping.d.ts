/** Maximum manifest version supported for each schema major. */
export interface MaxSchemaVersion {
    [schemaMajor: string]: string;
}
/** Manifest schema versions supported by a UI5 release. */
export interface UI5VersionEntry {
    maxSchemaVersion: MaxSchemaVersion;
}
/** UI5-to-manifest compatibility mapping from mapping.json. */
export interface MappingFile {
    /** Supported manifest schema versions for each UI5 release. */
    $byUI5Version: Record<string, UI5VersionEntry>;
    /**
     * Legacy latest manifest version for the branch.
     * @deprecated Derive the version for the desired schema major from $byUI5Version.
     */
    latest?: string;
    /**
     * Legacy UI5 major.minor to manifest version entries.
     * @deprecated Use $byUI5Version[ui5Version].maxSchemaVersion instead.
     */
    [ui5Version: `${number}.${number}`]: string | undefined;
}
