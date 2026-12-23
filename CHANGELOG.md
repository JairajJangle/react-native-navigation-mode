## [1.3.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.13...v1.3.0) (2026-12-23)

### Features

* **ios:** support Swift Package Manager ([07ad4d9](https://github.com/JairajJangle/react-native-navigation-mode/commit/07ad4d913c400c1a9662ef3c4c6c5a685b973d5e))

### Documentation

* **contributing:** state that the library has no native ios code ([ce13640](https://github.com/JairajJangle/react-native-navigation-mode/commit/ce13640c5d185f7c534e123dae1eff3d7349b747))
* state Swift Package Manager and CocoaPods support on iOS ([3683bf8](https://github.com/JairajJangle/react-native-navigation-mode/commit/3683bf8f676332cfd5c98e81b8253b7ea2829c94))

### Miscellaneous Chores

* **deps:** bump cross-spawn, terser and ws ([8100f6d](https://github.com/JairajJangle/react-native-navigation-mode/commit/8100f6dfda5efd06bb559fc595d9a4cf884a2417))
* **deps:** bump es-toolkit to 1.54.0 ([fccee87](https://github.com/JairajJangle/react-native-navigation-mode/commit/fccee87afc8a622f4cb91b8926a758a597566f08))
* **deps:** bump postcss-selector-parser and semver ([6151b8d](https://github.com/JairajJangle/react-native-navigation-mode/commit/6151b8d78d499719ed11aa7ab3e55d68e43faa45))
* **deps:** bump release-it to 21 and node to 24.24.0 ([bb7c402](https://github.com/JairajJangle/react-native-navigation-mode/commit/bb7c40220316d0f4bfc5736a0b1a2b604e783fbf))
* **deps:** bump vulnerable transitive deps ([9ea6c65](https://github.com/JairajJangle/react-native-navigation-mode/commit/9ea6c65dfa7870a10365807bfa19f99e62c55034))
* **deps:** bump ws ([13aa9c0](https://github.com/JairajJangle/react-native-navigation-mode/commit/13aa9c0177e884eed0f1c73e7912b26599402ba6))
* **deps:** patch dependabot security alerts via lockfile refresh ([b0a2018](https://github.com/JairajJangle/react-native-navigation-mode/commit/b0a20180ebd27e5c5939bec4af94874da6032f46))
* **deps:** patch fast-uri, body-parser and launch-editor advisories ([5d4f0fe](https://github.com/JairajJangle/react-native-navigation-mode/commit/5d4f0fe9470bb477f4ce8837c45dd4d27b1e844f))
* **deps:** upgrade react native to 0.89.1 and refresh test tooling ([2747d11](https://github.com/JairajJangle/react-native-navigation-mode/commit/2747d11271a4be72661a90a92bfd2f98cc9d8577))
* **example:** use the autolinking config of the library on iOS ([b34ae90](https://github.com/JairajJangle/react-native-navigation-mode/commit/b34ae908b4e83cc269a9e0cb3419cf8ac8d413e1))

### Continuous Integration

* **ios:** report the real build result and run codegen before pod install ([d1af230](https://github.com/JairajJangle/react-native-navigation-mode/commit/d1af230fdbc8679abb9256dabd5a2d0607c68f6a))
* release a major for breaking commits ([04afd61](https://github.com/JairajJangle/react-native-navigation-mode/commit/04afd61b38efca4043cacf5a25755339bad78ae7))
* **release:** list every commit type in release notes ([8698f83](https://github.com/JairajJangle/react-native-navigation-mode/commit/8698f83fec4c881dafc2bdc7dacc90fd9ac1ff83))
* **turbo:** include library sources in the native build cache key ([760762e](https://github.com/JairajJangle/react-native-navigation-mode/commit/760762e7c5aba8faa1943a8a6eb3d36af04c674a))
* **turbo:** include the autolinking config in the native build cache key ([16199dc](https://github.com/JairajJangle/react-native-navigation-mode/commit/16199dce864f43002dcafa6ab0e41cb6c0a06ec9))

### Tests

* accept npm 10 pack output ([3db13a6](https://github.com/JairajJangle/react-native-navigation-mode/commit/3db13a6e4bdbcb5ee975983ce9a046e82d2c995e))
* check that the autolinking config is valid and packed ([e9522eb](https://github.com/JairajJangle/react-native-navigation-mode/commit/e9522ebfaf69f273ebf5eb86ad73c1785c19ddd4))
* cover hook errors, rotation bursts, ios path and config plugin ([c995a55](https://github.com/JairajJangle/react-native-navigation-mode/commit/c995a55f024ce407dcc4033e89500cb293cfa37d))

## [1.2.13](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.12...v1.2.13) (2026-09-06)


### Bug Fixes

* **deps:** patch xmldom, fast-uri and qs advisories via lockfile refresh ([3e09602](https://github.com/JairajJangle/react-native-navigation-mode/commit/3e096025593402ab6e7accb4167a4d65ac863a2b))

## [1.2.12](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.11...v1.2.12) (2026-09-04)


### Bug Fixes

* **android:** skip explicit Kotlin plugin when AGP registers the kotlin extension ([#28](https://github.com/JairajJangle/react-native-navigation-mode/issues/28)) ([b74047d](https://github.com/JairajJangle/react-native-navigation-mode/commit/b74047dde12b74969fc3b0e77468ed8a2e04aa1c))

## [1.2.11](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.10...v1.2.11) (2026-08-18)


### Bug Fixes

* **deps:** resolve dependabot security alerts ([f117535](https://github.com/JairajJangle/react-native-navigation-mode/commit/f117535cc6770bac8fddecab24b0c7144b61191d))

## [1.2.10](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.9...v1.2.10) (2026-07-04)


### Bug Fixes

* **deps:** resolve dependabot alerts in dev tooling ([5edff68](https://github.com/JairajJangle/react-native-navigation-mode/commit/5edff6828d1801c26163b46bb07ced1e49aa4f23))
* guard loading state and settle insets after rotation ([fb81554](https://github.com/JairajJangle/react-native-navigation-mode/commit/fb815548ac3d75fce4fe80d1f9b0311493483d7d))
* report navigation bar height in landscape and update on rotation ([5236c08](https://github.com/JairajJangle/react-native-navigation-mode/commit/5236c089d5f094192cd9133c8d83d2da8e6f9705)), closes [#25](https://github.com/JairajJangle/react-native-navigation-mode/issues/25)

## [1.2.10-beta.2](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.10-beta.1...v1.2.10-beta.2) (2026-07-04)


### Bug Fixes

* **deps:** resolve dependabot alerts in dev tooling ([5edff68](https://github.com/JairajJangle/react-native-navigation-mode/commit/5edff6828d1801c26163b46bb07ced1e49aa4f23))
* guard loading state and settle insets after rotation ([fb81554](https://github.com/JairajJangle/react-native-navigation-mode/commit/fb815548ac3d75fce4fe80d1f9b0311493483d7d))

## [1.2.10-beta.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.9...v1.2.10-beta.1) (2026-06-16)


### Bug Fixes

* report navigation bar height in landscape and update on rotation ([5236c08](https://github.com/JairajJangle/react-native-navigation-mode/commit/5236c089d5f094192cd9133c8d83d2da8e6f9705)), closes [#25](https://github.com/JairajJangle/react-native-navigation-mode/issues/25)

## [1.2.9](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.8...v1.2.9) (2026-04-04)


### Bug Fixes

* **deps:** housekeeping - upgraded some deps ([c1f34ac](https://github.com/JairajJangle/react-native-navigation-mode/commit/c1f34ac0ad967c2cd18a2cf103173126a176f608))

## [1.2.8](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.7...v1.2.8) (2026-03-08)


### Bug Fixes

* **android:** add missing type field for pre-Q devices and improve code clarity ([ea2a03b](https://github.com/JairajJangle/react-native-navigation-mode/commit/ea2a03b98b0ee76111c29ed8eb7cef19ec56612f))

## [1.2.8-beta.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.7...v1.2.8-beta.1) (2026-03-02)


### Bug Fixes

* **android:** add missing type field for pre-Q devices and improve code clarity ([ea2a03b](https://github.com/JairajJangle/react-native-navigation-mode/commit/ea2a03b98b0ee76111c29ed8eb7cef19ec56612f))

## [1.2.7](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.6...v1.2.7) (2026-02-07)


### Bug Fixes

* maintenance - dev deps upgraded ([c4de5d1](https://github.com/JairajJangle/react-native-navigation-mode/commit/c4de5d14780e120ab575db841c37db51f24b8506))

## [1.2.6](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.5...v1.2.6) (2026-01-11)


### Bug Fixes

* [#15](https://github.com/JairajJangle/react-native-navigation-mode/issues/15) removed the need to mention expo plugin in app.json ([403b66d](https://github.com/JairajJangle/react-native-navigation-mode/commit/403b66dc5c8291083170563d334fcc8c252b5020))

## [1.2.5](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.4...v1.2.5) (2025-12-01)


### Bug Fixes

* resolve inconsistent isGestureNavigation detection on Android devices ([de42453](https://github.com/JairajJangle/react-native-navigation-mode/commit/de4245330d4a0aecef9f648985c19c59c687ff1e))

## [1.2.4](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.3...v1.2.4) (2025-11-07)


### Bug Fixes

* upgraded deps and remove rn cli dep ([536aca4](https://github.com/JairajJangle/react-native-navigation-mode/commit/536aca491f7a747a59fc9e803a53b2a276a21a1e))
* upgraded rn cli dep ([dbb1a95](https://github.com/JairajJangle/react-native-navigation-mode/commit/dbb1a9504e146f5727c663c7f834434a525dd9e4))

## [1.2.3](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.2...v1.2.3) (2025-09-24)


### Bug Fixes

* example/Gemfile to reduce vulnerabilities ([f1d9bd5](https://github.com/JairajJangle/react-native-navigation-mode/commit/f1d9bd5111dd5e5351b653a85a1f2297b20de6f0))

## [1.2.2](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.1...v1.2.2) (2025-09-01)


### Bug Fixes

* potential fix for missing import suggestion ([2fad6a4](https://github.com/JairajJangle/react-native-navigation-mode/commit/2fad6a427df4cdbf3b14328f7d343c7de5478085))

## [1.2.2-beta.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.1...v1.2.2-beta.1) (2025-09-01)


### Bug Fixes

* potential fix for missing import suggestion ([2fad6a4](https://github.com/JairajJangle/react-native-navigation-mode/commit/2fad6a427df4cdbf3b14328f7d343c7de5478085))

## [1.2.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.0...v1.2.1) (2025-08-02)


### Bug Fixes

* add null check for Android WindowInsets.getInsets() result ([7d18ab5](https://github.com/JairajJangle/react-native-navigation-mode/commit/7d18ab5d0cf12fe45a1639ecb8c624733777003e))

# [1.2.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.1.1...v1.2.0) (2025-07-21)


### Bug Fixes

* expo managed workflow incorrectly loading es module from common js context ([29d171f](https://github.com/JairajJangle/react-native-navigation-mode/commit/29d171f3ce9fd818340ecb0d8d6bfb82042fed0d))


### Features

* added support for expo managed workflows ([b60fc17](https://github.com/JairajJangle/react-native-navigation-mode/commit/b60fc17bbfb8d2682d5bc4c3840ce085c1d94a0a))

# [1.2.0-beta.2](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.2.0-beta.1...v1.2.0-beta.2) (2025-07-21)


### Bug Fixes

* expo managed workflow incorrectly loading es module from common js context ([29d171f](https://github.com/JairajJangle/react-native-navigation-mode/commit/29d171f3ce9fd818340ecb0d8d6bfb82042fed0d))

# [1.2.0-beta.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.1.1...v1.2.0-beta.1) (2025-07-21)


### Features

* added support for expo managed workflows ([b60fc17](https://github.com/JairajJangle/react-native-navigation-mode/commit/b60fc17bbfb8d2682d5bc4c3840ce085c1d94a0a))

## [1.1.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.1.0...v1.1.1) (2025-07-17)


### Bug Fixes

* **docs:** refined readme to be more intuitive ([d84df86](https://github.com/JairajJangle/react-native-navigation-mode/commit/d84df860c47d5a26aebe63674cb8ed6be8587b21))

# [1.1.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.0.4...v1.1.0) (2025-07-15)


### Features

* added function to get navigation bar height ([ade038b](https://github.com/JairajJangle/react-native-navigation-mode/commit/ade038bd5daf80fa984b7b690fb551a191a22d60))

## [1.0.4](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.0.3...v1.0.4) (2025-07-09)


### Bug Fixes

* fixed ios build issue due to missing spec file - removed the need for it ([68c305e](https://github.com/JairajJangle/react-native-navigation-mode/commit/68c305e3f29a7743942199f242a4b43f23916c2c))

## [1.0.3](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.0.2...v1.0.3) (2025-06-16)


### Bug Fixes

* **docs:** updated and fixed readme formatting ([d22e950](https://github.com/JairajJangle/react-native-navigation-mode/commit/d22e950f6173e3441aa5d0b6dfab55e8957e88c4))

## [1.0.2](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.0.1...v1.0.2) (2025-06-15)


### Bug Fixes

* version bump due to important readme and metadata updates ([4155f51](https://github.com/JairajJangle/react-native-navigation-mode/commit/4155f51cdf02964d1e2ff12b207b1bf334056de5))

## [1.0.1](https://github.com/JairajJangle/react-native-navigation-mode/compare/v1.0.0...v1.0.1) (2025-06-15)


### Bug Fixes

* version bump due to important readme and metadata updates ([376ef37](https://github.com/JairajJangle/react-native-navigation-mode/commit/376ef37fc84528d06239ef2098ac99661d195fb1))

# [1.0.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v0.4.0...v1.0.0) (2025-06-14)


### Features

* version bump ([d078a2f](https://github.com/JairajJangle/react-native-navigation-mode/commit/d078a2fb246fe1343b1cf3c47b8a4b4db57db8ae))


### BREAKING CHANGES

* major release version bump

# [0.4.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v0.3.0...v0.4.0) (2025-06-13)


### Features

* cleanup - removed unnecessary functions ([1693be6](https://github.com/JairajJangle/react-native-navigation-mode/commit/1693be6dc1d34a57d47f51aeda12fb7e45b9df5c))

# [0.3.0](https://github.com/JairajJangle/react-native-navigation-mode/compare/v0.2.0...v0.3.0) (2025-06-13)


### Features

* workflow release & enabled     provenance: true ([6ff769a](https://github.com/JairajJangle/react-native-navigation-mode/commit/6ff769a9d5f4e6df128f538ad73266bbdd8e8f9e))
* workflow release & enabled publish provenance ([7ecbf83](https://github.com/JairajJangle/react-native-navigation-mode/commit/7ecbf83e1433bb1c8a89468a75fcbe5ce529422c))
