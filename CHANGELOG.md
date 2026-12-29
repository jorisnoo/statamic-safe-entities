# Changelog

All notable changes to this project will be documented in this file.

## [0.4.0] - 2026-12-29

### Breaking

- Requires PHP 8.4 or later. Sites on PHP 8.2 or 8.3 should upgrade PHP before updating the addon.

### Fixed

- The button that shows or hides special characters now has its eye icon in the Bard field settings, where it used to be an empty gap.

## [0.3.0] - 2026-11-19

### Breaking

- Requires Statamic 6. The Bard buttons and utility use its control panel; Statamic 5 sites should upgrade the CMS before upgrading the addon.

### Fixed

- The toolbar and utility now use the editor's control-panel language. Configured labels override translations, and the visibility toggle previews aliases using their configured output.
- The Special Characters utility lists custom replacements as text and shows quotation marks correctly in English, French and German.
- Publishing an updated control-panel bundle removes obsolete chunks once the current manifest is in place.

## [0.2.2](https://github.com/jorisnoo/statamic-safe-entities/releases/tag/0.2.2) (2026-09-14)

### ⚠ BREAKING CHANGES

- remove auto-hyphenation feature and dependencies ([894e954](https://github.com/jorisnoo/statamic-safe-entities/commit/894e954017a0fae11fc40f6337d263c067b3d69d))

### Features

- remove auto-hyphenation feature and dependencies ([894e954](https://github.com/jorisnoo/statamic-safe-entities/commit/894e954017a0fae11fc40f6337d263c067b3d69d))

### Build System

- regenerate build assets ([6609ac2](https://github.com/jorisnoo/statamic-safe-entities/commit/6609ac2c70c71777de29fc62a0223b2c94e63d7e))
## [0.2.1](https://github.com/jorisnoo/statamic-safe-entities/releases/tag/0.2.1) (2026-07-10)

### Bug Fixes

- remove unsafe whole-page replacement middleware ([c7f38dd](https://github.com/jorisnoo/statamic-safe-entities/commit/c7f38dd286964f3aa1902af035c09f985f1bd3ea))

### Build System

- drop Laravel 11 support ([57f680d](https://github.com/jorisnoo/statamic-safe-entities/commit/57f680da812fb0fc4ab853fe47b29e3ea93bfa63))
- add justfile and simplify ci workflows ([8ea2af0](https://github.com/jorisnoo/statamic-safe-entities/commit/8ea2af0b4d182dabeea702b413c503cb139fa6bd))

### Chores

- **deps:** minor update ([de4c3fa](https://github.com/jorisnoo/statamic-safe-entities/commit/de4c3fa65f3d7ad53ec17dd141a5dda6b22b595a))
- stop tracking package-lock.json ([7d86e35](https://github.com/jorisnoo/statamic-safe-entities/commit/7d86e35cc058c97d665519a20e661f54ca003cb7))
## [0.2.0](https://github.com/jorisnoo/statamic-safe-entities/releases/tag/0.2.0) (2026-03-27)

### Features

- add auto-hyphenate and entity-visibility extensions with dependabot automation ([e7b19d8](https://github.com/jorisnoo/statamic-safe-entities/commit/e7b19d8d7f2fde4c661bb8c8175365301e2fddda))
- merge replacements into unified entities table on CP utility page ([d923dd2](https://github.com/jorisnoo/statamic-safe-entities/commit/d923dd2f75673c6549e26257b0c48f020a9c54f1))

### Build System

- rebuild assets with updated extensions and components ([0aa0e3d](https://github.com/jorisnoo/statamic-safe-entities/commit/0aa0e3d002ef3ca633d38d187d1a74d2f22ae527))
## [0.1.1](https://github.com/jorisnoo/statamic-safe-entities/releases/tag/0.1.1) (2026-03-18)

### Features

- add localized descriptions for safe entities ([b06df62](https://github.com/jorisnoo/statamic-safe-entities/commit/b06df6204d61be323cb8fde89483a4aea853509e))

### Build System

- clean dist directory before building ([dbe5709](https://github.com/jorisnoo/statamic-safe-entities/commit/dbe57092e07e1b58555a0c997b67c24558edcdf3))
## [0.1.0](https://github.com/jorisnoo/statamic-safe-entities/releases/tag/0.1.0) (2026-03-18)

### Features

- add entity translations and replacement middleware ([0d7584d](https://github.com/jorisnoo/statamic-safe-entities/commit/0d7584d1d52934ce7f9b06c47c674f89d2a0c65b))
- add entity aliasing and custom replacements with utility page ([ea56016](https://github.com/jorisnoo/statamic-safe-entities/commit/ea56016ac9ff515c1f756b2cdadf9b0400a9d0a5))

### Continuous Integration

- remove dependabot auto-merge and php code style workflows ([e559e79](https://github.com/jorisnoo/statamic-safe-entities/commit/e559e792eca5404169ef98eaee15e97069a43373))
