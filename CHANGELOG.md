# Changelog

## [0.2.9](https://github.com/nozomiishii/pm/compare/v0.2.8...v0.2.9) (2026-12-26)


### Features

* add local Raycast extension with CLI auto-registration ([#439](https://github.com/nozomiishii/pm/issues/439)) ([ac25b96](https://github.com/nozomiishii/pm/commit/ac25b9663d157d97b17f2f3da6e1b9c45a07079d))

## [0.2.8](https://github.com/nozomiishii/pm/compare/v0.2.7...v0.2.8) (2026-12-24)

### Features

- add pm init zsh subcommand ([#437](https://github.com/nozomiishii/pm/issues/437)) ([3fc563c](https://github.com/nozomiishii/pm/commit/3fc563c6d312ce6ed03506f633fb4b60f4c2b1a9))

## [0.2.7](https://github.com/nozomiishii/pm/compare/v0.2.6...v0.2.7) (2026-10-13)

### Bug Fixes

- restore guard clauses with eslint-config 2.7.2 ([#309](https://github.com/nozomiishii/pm/issues/309)) ([157a0f9](https://github.com/nozomiishii/pm/commit/157a0f99df497c9c15e9ab9a4a59c6297c2fe625))
- satisfy prefer-ternary ([#303](https://github.com/nozomiishii/pm/issues/303)) ([f580e85](https://github.com/nozomiishii/pm/commit/f580e85623f446dbc0843965baffce94ec8184b0))

## [0.2.6](https://github.com/nozomiishii/pm/compare/v0.2.5...v0.2.6) (2026-07-31)

### Bug Fixes

- build release binaries on macOS so darwin executables are signed ([#219](https://github.com/nozomiishii/pm/issues/219)) ([2883f24](https://github.com/nozomiishii/pm/commit/2883f248582af196c2f2928d55a90b2a847af543))

## [0.2.5](https://github.com/nozomiishii/pm/compare/v0.2.4...v0.2.5) (2026-07-30)

### Bug Fixes

- use Node.js 25.7 for executable builds ([#200](https://github.com/nozomiishii/pm/issues/200)) ([114ff21](https://github.com/nozomiishii/pm/commit/114ff219e1b7520ae6b28a6a7c65bb90bff562bd))

## [0.2.4](https://github.com/nozomiishii/pm/compare/v0.2.3...v0.2.4) (2026-07-22)

### Features

- add required summary gate job with changes detection to test workflow ([#142](https://github.com/nozomiishii/pm/issues/142)) ([7b298e9](https://github.com/nozomiishii/pm/commit/7b298e9f9e2eb720dbd3bb6932bfdb5220857707))

### Bug Fixes

- rename test workflow to CI and add unique gate name ([#150](https://github.com/nozomiishii/pm/issues/150)) ([bd33288](https://github.com/nozomiishii/pm/commit/bd33288cb00d06d983823f9e36179d97b0e02f89))

## [0.2.3](https://github.com/nozomiishii/pm/compare/v0.2.2...v0.2.3) (2026-05-21)

### Bug Fixes

- checkout released tag in publish jobs to avoid stale republish ([#106](https://github.com/nozomiishii/pm/issues/106)) ([b77fe7f](https://github.com/nozomiishii/pm/commit/b77fe7f1c1e00389957f40e3390c5fd60dec7fbb))

## [0.2.2](https://github.com/nozomiishii/pm/compare/v0.2.1...v0.2.2) (2026-05-21)

### Bug Fixes

- scope release app token permissions and pin op cli version ([#101](https://github.com/nozomiishii/pm/issues/101)) ([c9cd02f](https://github.com/nozomiishii/pm/commit/c9cd02f715ac6ee448d5f1b333e3fa420f215ff0))

## [0.2.1](https://github.com/nozomiishii/pm/compare/v0.2.0...v0.2.1) (2026-05-10)

### Features

- show README preview in fzf picker ([#86](https://github.com/nozomiishii/pm/issues/86)) ([0e44d7f](https://github.com/nozomiishii/pm/commit/0e44d7faf7cdc2c67a66ae0f87e60a64b033959f))

## [0.2.0](https://github.com/nozomiishii/pm/compare/v0.1.8...v0.2.0) (2026-05-01)

### ⚠ BREAKING CHANGES

- pm create-workspace subcommand has been removed.

### Features

- remove create-workspace command ([#76](https://github.com/nozomiishii/pm/issues/76)) ([ebd51f8](https://github.com/nozomiishii/pm/commit/ebd51f83983a7e4b528aad2cc1f47911f28a5e61))

## [0.1.8](https://github.com/nozomiishii/pm/compare/v0.1.7...v0.1.8) (2026-04-25)

### Bug Fixes

- ci: scope github-actions trigger to pull_request only ([#72](https://github.com/nozomiishii/pm/issues/72)) ([8a3e985](https://github.com/nozomiishii/pm/commit/8a3e985c4594ba618ac546af819ca4bd44baff3f))
- ci: scope test trigger to pull_request only ([#73](https://github.com/nozomiishii/pm/issues/73)) ([33d1b0e](https://github.com/nozomiishii/pm/commit/33d1b0e22dccd1f19b5b31aa1b2915c6339fd02a))
- forbid BREAKING CHANGE footer for ops-only changes ([#74](https://github.com/nozomiishii/pm/issues/74)) ([97fe570](https://github.com/nozomiishii/pm/commit/97fe570f0cb83649c46fa2c2f490dd5ed7550c0b))
- update shared CI workflows to v1.1.1 and add pull-requests read ([#46](https://github.com/nozomiishii/pm/issues/46)) ([555cd56](https://github.com/nozomiishii/pm/commit/555cd563ea030776c38e7b4ebf3f08f1043dc589))

## [0.1.7](https://github.com/nozomiishii/pm/compare/v0.1.6...v0.1.7) (2026-04-02)

### Features

- add bunfig.toml with minimumReleaseAge for supply chain protection ([#38](https://github.com/nozomiishii/pm/issues/38)) ([d32af9d](https://github.com/nozomiishii/pm/commit/d32af9dcb2dcf6d99857f89e5f46974ebdd3af06))
- use GitHub App token for release-please to trigger CI on PRs ([#42](https://github.com/nozomiishii/pm/issues/42)) ([453272b](https://github.com/nozomiishii/pm/commit/453272bada78c170f084f209aa3433a31948a13a))

## [0.1.6](https://github.com/nozomiishii/pm/compare/v0.1.5...v0.1.6) (2026-04-01)

### Bug Fixes

- add shebang to npm build output ([#35](https://github.com/nozomiishii/pm/issues/35)) ([aaac401](https://github.com/nozomiishii/pm/commit/aaac4018db642375c6d3908d608a4e75e53af107))

## [0.1.5](https://github.com/nozomiishii/pm/compare/v0.1.4...v0.1.5) (2026-03-29)

### Bug Fixes

- add issues write permission to release-please workflow ([#31](https://github.com/nozomiishii/pm/issues/31)) ([c8718ef](https://github.com/nozomiishii/pm/commit/c8718ef2aaef8786057ab0d8304b270fe473d642))

## [0.1.4](https://github.com/nozomiishii/pm/compare/v0.1.3...v0.1.4) (2026-03-25)

### Bug Fixes

- remove component prefix from release tags ([#29](https://github.com/nozomiishii/pm/issues/29)) ([62b436d](https://github.com/nozomiishii/pm/commit/62b436ded1cd1495dc8f2aeb686ff92d03551067))

## [0.1.3](https://github.com/nozomiishii/pm/compare/pm-v0.1.2...pm-v0.1.3) (2026-03-24)

### Features

- add --version flag to CLI ([#26](https://github.com/nozomiishii/pm/issues/26)) ([3a12994](https://github.com/nozomiishii/pm/commit/3a1299437415e8eddc9ee5da8ee9a841063dfbb5))
- add dev command, reorganize demo scripts, and fix help text ([#10](https://github.com/nozomiishii/pm/issues/10)) ([6b369fb](https://github.com/nozomiishii/pm/commit/6b369fb46102c87fcbdf5a4f45bf68891f182fe6))
- add logo screenshot, reorganize scripts, and update demo messages ([#9](https://github.com/nozomiishii/pm/issues/9)) ([877d5d8](https://github.com/nozomiishii/pm/commit/877d5d8b977a9a965e58f2301c55d46bc2dbc8c2))
- add npm publish support ([#23](https://github.com/nozomiishii/pm/issues/23)) ([77afd9b](https://github.com/nozomiishii/pm/commit/77afd9b639481f0446e5ff8dfbcd7e225e5b8e1b))
- add PM_CONFIG hint to post-install message ([#16](https://github.com/nozomiishii/pm/issues/16)) ([56c576d](https://github.com/nozomiishii/pm/commit/56c576df0be78281740e2d528c7d70b7fddb0bd7))
- add uninstall command and uninstall.sh ([#15](https://github.com/nozomiishii/pm/issues/15)) ([154c58b](https://github.com/nozomiishii/pm/commit/154c58b1bb8fb809e886eafe74143704dc54f839))
- update README language links to show all languages ([#21](https://github.com/nozomiishii/pm/issues/21)) ([514f6a4](https://github.com/nozomiishii/pm/commit/514f6a4cf60a0d910b37a632ad81be08ce61d650))

### Bug Fixes

- simplify release-please PR title ([#25](https://github.com/nozomiishii/pm/issues/25)) ([2ab513a](https://github.com/nozomiishii/pm/commit/2ab513ae0ee5214f7d0b09d4a72405eb9811b99b))
- use PATH export as shell config marker instead of comment ([#12](https://github.com/nozomiishii/pm/issues/12)) ([73e0eae](https://github.com/nozomiishii/pm/commit/73e0eae696b48dacae203f6bf82d40dc555ce4bd))

## [0.1.2](https://github.com/nozomiishii/pm/compare/v0.1.1...v0.1.2) (2026-03-23)

### Features

- add uninstall command and uninstall.sh ([#15](https://github.com/nozomiishii/pm/issues/15)) ([154c58b](https://github.com/nozomiishii/pm/commit/154c58b1bb8fb809e886eafe74143704dc54f839))

### Bug Fixes

- use PATH export as shell config marker instead of comment ([#12](https://github.com/nozomiishii/pm/issues/12)) ([73e0eae](https://github.com/nozomiishii/pm/commit/73e0eae696b48dacae203f6bf82d40dc555ce4bd))

## [0.1.1](https://github.com/nozomiishii/pm/compare/v0.1.0...v0.1.1) (2026-03-23)

### Features

- add dev command, reorganize demo scripts, and fix help text ([#10](https://github.com/nozomiishii/pm/issues/10)) ([6b369fb](https://github.com/nozomiishii/pm/commit/6b369fb46102c87fcbdf5a4f45bf68891f182fe6))
- add logo screenshot, reorganize scripts, and update demo messages ([#9](https://github.com/nozomiishii/pm/issues/9)) ([877d5d8](https://github.com/nozomiishii/pm/commit/877d5d8b977a9a965e58f2301c55d46bc2dbc8c2))
