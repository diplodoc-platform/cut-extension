# Changelog

## [2.0.1](https://github.com/diplodoc-platform/cut-extension/compare/v2.0.0...v2.0.1) (2026-12-10)


### Bug Fixes

* **plugin:** recognize legacy cuts with empty bodies ([#120](https://github.com/diplodoc-platform/cut-extension/issues/120)) ([2a89dbf](https://github.com/diplodoc-platform/cut-extension/commit/2a89dbf48ac2c08d13da368d4c438d1ce876eb6a))

## [2.0.0](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.8...v2.0.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* **cut:** Cut uses the next major releases of Directive and Utils and TypeScript 5.3 or newer for public parser declarations.

### Features

* **cut:** support the Transform 5 parser graph ([3605546](https://github.com/diplodoc-platform/cut-extension/commit/360554628e0ca93e5255841806ad1481bd436ffa))


### Bug Fixes

* **cut:** require the native Markdown-it 15 host ([56dafb8](https://github.com/diplodoc-platform/cut-extension/commit/56dafb850c87fe1723172c6475215a2b7d23d869))

## [1.1.8](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.7...v1.1.8) (2026-10-28)


### Bug Fixes

* **deps:** Update @diplodoc/directive@0.4.0 ([01102ba](https://github.com/diplodoc-platform/cut-extension/commit/01102bae9f86bb9493ffd58385c2ef9a8c122054))

## [1.1.7](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.6...v1.1.7) (2026-08-07)


### Bug Fixes

* exclude build:clean from the parallel build glob ([#86](https://github.com/diplodoc-platform/cut-extension/issues/86)) ([9b0fc5f](https://github.com/diplodoc-platform/cut-extension/commit/9b0fc5f4b80b42378fd745766d247cb8278a647a))
* Upgrade typescript to 5.9.3 DOCSTOOLS-6357 ([8baa6e2](https://github.com/diplodoc-platform/cut-extension/commit/8baa6e29654209e90580454ab6fc7adfb11288e4))
* Upgrade typescript to 6.0.3 DOCSTOOLS-6359 ([b7c99ce](https://github.com/diplodoc-platform/cut-extension/commit/b7c99ce82f0ec6f3f670d08c8ee703b0b82df971))

## [1.1.6](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.5...v1.1.6) (2026-07-24)


### Bug Fixes

* skip warn ([#84](https://github.com/diplodoc-platform/cut-extension/issues/84)) ([b31d66f](https://github.com/diplodoc-platform/cut-extension/commit/b31d66f90779af28953d478fc5777e59b4633e99))

## [1.1.5](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.4...v1.1.5) (2026-07-21)


### Bug Fixes

* **deps:** Update @diplodoc/utils@2.3.5 ([#81](https://github.com/diplodoc-platform/cut-extension/issues/81)) ([ae45237](https://github.com/diplodoc-platform/cut-extension/commit/ae452372fdd7dcc579610cb335d20a7d055b8711))

## [1.1.4](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.3...v1.1.4) (2026-06-26)


### Bug Fixes

* prevent collapsed cut from re-opening on tab refocus ([#69](https://github.com/diplodoc-platform/cut-extension/issues/69)) ([85db2b3](https://github.com/diplodoc-platform/cut-extension/commit/85db2b37076401c3bd24b36eaabff133c0a046d9))

## [1.1.3](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.2...v1.1.3) (2026-05-28)


### Bug Fixes

* **deps:** Update @diplodoc/directive@0.3.4 ([#65](https://github.com/diplodoc-platform/cut-extension/issues/65)) ([801b9d6](https://github.com/diplodoc-platform/cut-extension/commit/801b9d6383786a1f69b7e288a5caf69b929474ae))
* **deps:** Update @diplodoc/utils@2.2.3 ([#66](https://github.com/diplodoc-platform/cut-extension/issues/66)) ([7770559](https://github.com/diplodoc-platform/cut-extension/commit/77705592f7e5da25c0a4b2765ff0593852d9aaa7))

## [1.1.2](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.1...v1.1.2) (2026-05-28)


### Bug Fixes

* **cut-extension:** correct vitest config paths for tests directory ([83cfbd2](https://github.com/diplodoc-platform/cut-extension/commit/83cfbd20b2bd3424d895271fb5d521b27a7d88e7))
* **deps:** updated node to 24 ([#64](https://github.com/diplodoc-platform/cut-extension/issues/64)) ([549e93c](https://github.com/diplodoc-platform/cut-extension/commit/549e93cd93b8b6bf000e41cb45bebbe03d472c0c))

## [1.1.1](https://github.com/diplodoc-platform/cut-extension/compare/v1.1.0...v1.1.1) (2026-01-15)


### Bug Fixes

* **cut-extension:** exclude build and tests from typecheck ([4d80a33](https://github.com/diplodoc-platform/cut-extension/commit/4d80a33f37ef8e3432df3e1a8f1b6ba9dccfb590))
* Fix cut expanding on focus ([1780ac6](https://github.com/diplodoc-platform/cut-extension/commit/1780ac6a1d172148081748d71a2d19801c9f2b97))
* Remove useless workflows ([95b28ea](https://github.com/diplodoc-platform/cut-extension/commit/95b28eab513e849e01527d03817262ed0661aa98))
* Remove useless workflows ([8e3abb8](https://github.com/diplodoc-platform/cut-extension/commit/8e3abb8e245db2d48e715ddcf02d75bf744b03fd))

## [1.1.0](https://github.com/diplodoc-platform/cut-extension/compare/v1.0.0...v1.1.0) (2025-08-28)


### Features

* Handle browser focus ([eae877c](https://github.com/diplodoc-platform/cut-extension/commit/eae877c1e81429b18aa0c9d67199b2aeb4c98b95))
* Remove useless React runtime ([81c2e6b](https://github.com/diplodoc-platform/cut-extension/commit/81c2e6b05309c18e164b117b3687952e65329004))

## [1.0.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.7.4...v0.8.0) (2025-08-27)

### ⚠ BREAKING CHANGES

- Remove useless click handler
- Remove public `open` class on details tag
- Remove public `destroy` method on CutController

### Features

- Add runtime `false` value ([1e32222](https://github.com/diplodoc-platform/cut-extension/commit/1e322226851751b1e9cca3fe8aa0f7e49a6cbda9))
- Add scrollIntoView options ([d466a37](https://github.com/diplodoc-platform/cut-extension/commit/d466a3752860f08d9b01fd98acb04a6b7062290f))
- Remove useless click handler ([1cfb113](https://github.com/diplodoc-platform/cut-extension/commit/1cfb113913cd19ab9e14b078be9caec3cf863e1d))

### Bug Fixes

- update version actions, node 22 ([d448b8a](https://github.com/diplodoc-platform/cut-extension/commit/d448b8a94bde7fa70dcaf4038f155a07ba1f88e8))

## [0.7.4](https://github.com/diplodoc-platform/cut-extension/compare/v0.7.3...v0.7.4) (2025-05-21)

### Bug Fixes

- **styles:** fixed float handling in content ([#42](https://github.com/diplodoc-platform/cut-extension/issues/42)) ([21c9417](https://github.com/diplodoc-platform/cut-extension/commit/21c941702f12970b0e5d75e4ba3207d4bf31def6))

## [0.7.3](https://github.com/diplodoc-platform/cut-extension/compare/v0.7.2...v0.7.3) (2025-02-27)

### Bug Fixes

- make cute title text selectable ([#38](https://github.com/diplodoc-platform/cut-extension/issues/38)) ([7dff3c7](https://github.com/diplodoc-platform/cut-extension/commit/7dff3c7e8175d3888c1c0f880e3b5c9286866ee4))

## [0.7.2](https://github.com/diplodoc-platform/cut-extension/compare/v0.7.1...v0.7.2) (2025-02-04)

### Bug Fixes

- remove redundant list styles ([#35](https://github.com/diplodoc-platform/cut-extension/issues/35)) ([50a568a](https://github.com/diplodoc-platform/cut-extension/commit/50a568af8bdb7e0f92b0e5af164e58ba8ebc930e))

## [0.7.1](https://github.com/diplodoc-platform/cut-extension/compare/v0.7.0...v0.7.1) (2025-01-29)

### Bug Fixes

- bump utils v2.0.1 ([5f73b6c](https://github.com/diplodoc-platform/cut-extension/commit/5f73b6cd9f88e6b7db80ca100ab4f5b67fbed769))

## [0.7.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.6.1...v0.7.0) (2025-01-29)

### Features

- bump utils lib, optional react ([46f6ccc](https://github.com/diplodoc-platform/cut-extension/commit/46f6cccc7a817205feab1e2564af0130d6f87252))

## [0.6.1](https://github.com/diplodoc-platform/cut-extension/compare/v0.6.0...v0.6.1) (2025-01-22)

### Bug Fixes

- workaround for cut page search ([#30](https://github.com/diplodoc-platform/cut-extension/issues/30)) ([171da43](https://github.com/diplodoc-platform/cut-extension/commit/171da43b970d08afde5411a602ab11fba4bc76ac))

## [0.6.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.5.0...v0.6.0) (2024-12-18)

### Features

- move utils from peer ([4d1d068](https://github.com/diplodoc-platform/cut-extension/commit/4d1d0689a42082984f98df05b2a6153f0f7a3b33))

## [0.5.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.4.0...v0.5.0) (2024-11-27)

### Features

- update `@diplodoc/directive` to v0.3.0 ([#24](https://github.com/diplodoc-platform/cut-extension/issues/24)) ([244ab98](https://github.com/diplodoc-platform/cut-extension/commit/244ab98e68ec167eb3cae1568d80bea1c4ccc68f))

## [0.4.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.3.2...v0.4.0) (2024-11-20)

### Features

- **plugin:** support directive syntax ([#22](https://github.com/diplodoc-platform/cut-extension/issues/22)) ([415977d](https://github.com/diplodoc-platform/cut-extension/commit/415977d61e2cc6d99c7709d8caca36d094743202))

## [0.3.2](https://github.com/diplodoc-platform/cut-extension/compare/v0.3.1...v0.3.2) (2024-10-24)

### Bug Fixes

- **styles:** deleted debug outline style ([#19](https://github.com/diplodoc-platform/cut-extension/issues/19)) ([cb45655](https://github.com/diplodoc-platform/cut-extension/commit/cb456554fb43637e04bc01f15339fae6e66e1e21))

## [0.3.1](https://github.com/diplodoc-platform/cut-extension/compare/v0.3.0...v0.3.1) (2024-10-22)

### Bug Fixes

- **package:** add exports for runtime styles ([#17](https://github.com/diplodoc-platform/cut-extension/issues/17)) ([d17f829](https://github.com/diplodoc-platform/cut-extension/commit/d17f829f78e2ddb34d38de3a8bb535f349fd2014))

## [0.3.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.5...v0.3.0) (2024-09-30)

### Features

- add react runtime ([03110ee](https://github.com/diplodoc-platform/cut-extension/commit/03110eed6c80d7da0eee7919d222d86b391b9b9c))

## [0.2.5](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.4...v0.2.5) (2024-09-04)

### Bug Fixes

- change utils version ([c290526](https://github.com/diplodoc-platform/cut-extension/commit/c290526b22ff3999e25a3fd517096f1bed371389))

## [0.2.4](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.3...v0.2.4) (2024-09-03)

### Bug Fixes

- remove focus from plugin ([d563d57](https://github.com/diplodoc-platform/cut-extension/commit/d563d57f2721eb21d662b72eaeb9a0c031bf5c73))

## [0.2.3](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.2...v0.2.3) (2024-08-30)

### Bug Fixes

- add prepublish script ([d48af1a](https://github.com/diplodoc-platform/cut-extension/commit/d48af1adf530132f8084c34e551c412bdafa7fac))

## [0.2.2](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.1...v0.2.2) (2024-08-30)

### Bug Fixes

- change npm files ([4d7703b](https://github.com/diplodoc-platform/cut-extension/commit/4d7703b38e453c4a44036f4cae67b437622925e8))

## [0.2.1](https://github.com/diplodoc-platform/cut-extension/compare/v0.2.0...v0.2.1) (2024-08-30)

### Bug Fixes

- tests scripts ([da43e42](https://github.com/diplodoc-platform/cut-extension/commit/da43e42bb58b6a36e9ab1a2c9d1ba50849467ebe))

## [0.2.0](https://github.com/diplodoc-platform/cut-extension/compare/v0.1.0...v0.2.0) (2024-08-29)

### Features

- add anchors, change configs ([#6](https://github.com/diplodoc-platform/cut-extension/issues/6)) ([756cb27](https://github.com/diplodoc-platform/cut-extension/commit/756cb277617e4100dd2201bf2a00f26600a9bd03))
- use &lt;details&gt; tag for cuts ( ([#4](https://github.com/diplodoc-platform/cut-extension/issues/4)) ([980c5e0](https://github.com/diplodoc-platform/cut-extension/commit/980c5e0458e376848a653bd8d865279bc2f7b2f7))

### Bug Fixes

- scripts ([ef22666](https://github.com/diplodoc-platform/cut-extension/commit/ef22666e1dc185119a8de98b55fdc1f2e756d61e))
- workflows on master ([b6bc9c3](https://github.com/diplodoc-platform/cut-extension/commit/b6bc9c3c40d4c218dafeef5475435226746e11cf))

## 0.1.0 (2024-07-31)

### chore

- first release ([fe58fde](https://github.com/diplodoc-platform/cut-extension/commit/fe58fde388ec5ebd8dbe4de28086ab951da62a4a))
