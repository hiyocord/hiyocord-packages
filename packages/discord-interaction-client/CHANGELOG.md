# @hiyocord/discord-interaction-client

## 0.6.2

### Patch Changes

- [#247](https://github.com/hiyocord/hiyocord-packages/pull/247) [`74150e1`](https://github.com/hiyocord/hiyocord-packages/commit/74150e1dd2aeac2bf4a0534918af7ddc67ba9b8e) Thanks [@kurages](https://github.com/kurages)! - 0.6.0の不具合を直す。
  
  - `SimpleInteractionHandlerResolver` が、メッセージコンポーネントとモーダルを処理しない
  - ハンドラーで `getOption` や `getRole` などを呼び出すとエラーになる
  - Pingの応答の形式が正しくない
  
  `createMessageComponent`、`createModal`、`createMessageCommand`、`createUserCommand` でも、環境変数の型を指定できるようにする。

## 0.6.1

### Patch Changes

- [#245](https://github.com/hiyocord/hiyocord-packages/pull/245) [`7b95a80`](https://github.com/hiyocord/hiyocord-packages/commit/7b95a809b8b3a738f78734cd8e65eaed3da29045) Thanks [@kurages](https://github.com/kurages)! - 依存関係を更新する。`@hiyocord/tsconfig` は `@cloudflare/workers-types` 5とVitest 5を使う。`@hiyocord/discord-interaction-client` の型定義に、利用者側で解決できないインポートが残る問題を直す。

## 0.6.0

### Minor Changes

- [#223](https://github.com/hiyocord/hiyocord-packages/pull/223) [`ce0f5c1`](https://github.com/hiyocord/hiyocord-packages/commit/ce0f5c10901a0f9f542b0a107403c75796880703) Thanks [@kurages](https://github.com/kurages)! - feat: implement simple message component and modal submit handler resolvers

## 0.5.10

### Patch Changes

- [`1a4620d`](https://github.com/hiyocord/hiyocord-packages/commit/1a4620dbfe4fdaf4b77c03aedd0d00231095864d) Thanks [@kurages](https://github.com/kurages)! - feat: enhance BaseApplicationCommandHandler to support additional command options

## 0.5.9

### Patch Changes

- [`cdf0037`](https://github.com/hiyocord/hiyocord-packages/commit/cdf00372e403ecc3a7a353bd6e95e8f4995b1bba) Thanks [@kurages](https://github.com/kurages)! - feat: add options property to BaseApplicationCommandHandler for command options support

## 0.5.8

### Patch Changes

- [`2a8a76e`](https://github.com/hiyocord/hiyocord-packages/commit/2a8a76e574ca8b179557f9b5e266b0e0e52aa58a) Thanks [@kurages](https://github.com/kurages)! - fix: change BlankEnv type from Record<string, string> to object for broader compatibility

## 0.5.7

### Patch Changes

- [`205c349`](https://github.com/hiyocord/hiyocord-packages/commit/205c3498827cebab34245a7558c874c0a03cd883) Thanks [@kurages](https://github.com/kurages)! - fix: update BaseInteractionHandler to use BlankEnv for consistent environment handling

## 0.5.6

### Patch Changes

- [#206](https://github.com/hiyocord/hiyocord-packages/pull/206) [`57a9573`](https://github.com/hiyocord/hiyocord-packages/commit/57a9573e31d4346d1011a8ce1f5e8d45c6ce5ce9) Thanks [@kurages](https://github.com/kurages)! - fix: update execute function to use ExecuteParam for cleaner parameter handling

## 0.5.5

### Patch Changes

- [#197](https://github.com/hiyocord/hiyocord-packages/pull/197) [`36d1fa4`](https://github.com/hiyocord/hiyocord-packages/commit/36d1fa40e643cc58ef05be18aeca10d4c719f25f) Thanks [@kurages](https://github.com/kurages)! - fix: update handle method to require context object in BaseInteractionHandler

## 0.5.4

### Patch Changes

- [#195](https://github.com/hiyocord/hiyocord-packages/pull/195) [`67f903b`](https://github.com/hiyocord/hiyocord-packages/commit/67f903b957e933ba43e84593dc0a69d43ad86740) Thanks [@kurages](https://github.com/kurages)! - fix: update fetchHandler to use request cloning for body extraction

## 0.5.3

### Patch Changes

- [#193](https://github.com/hiyocord/hiyocord-packages/pull/193) [`deeb199`](https://github.com/hiyocord/hiyocord-packages/commit/deeb199a6410fac53432623e2b6809de9e6eadd8) Thanks [@kurages](https://github.com/kurages)! - fix: update handler to accept context object for request in fetchHandler

## 0.5.2

### Patch Changes

- [#191](https://github.com/hiyocord/hiyocord-packages/pull/191) [`9010601`](https://github.com/hiyocord/hiyocord-packages/commit/9010601e25063491bc9537d5f5f7ac5a3e532b63) Thanks [@kurages](https://github.com/kurages)! - fix: remove unnecessary request cloning in fetchHandler

## 0.5.1

### Patch Changes

- [#190](https://github.com/hiyocord/hiyocord-packages/pull/190) [`0ff7731`](https://github.com/hiyocord/hiyocord-packages/commit/0ff773144a6b2bcf57b2e0005533ed7efc9ad15c) Thanks [@kurages](https://github.com/kurages)! - fix clone

## 0.5.0

### Minor Changes

- [#187](https://github.com/hiyocord/hiyocord-packages/pull/187) [`c635ec5`](https://github.com/hiyocord/hiyocord-packages/commit/c635ec5d7d6a0446e70197faec74fb3b13f94ca2) Thanks [@kurages](https://github.com/kurages)! - handlerでrequestを扱いたい

## 0.4.1

### Patch Changes

- [`d93d9c2`](https://github.com/hiyocord/hiyocord-packages/commit/d93d9c2dd7c2f5025612c93d7305f4c94905a394) Thanks [@kurages](https://github.com/kurages)! - 型定義修正

## 0.4.0

### Minor Changes

- [`3d479ea`](https://github.com/hiyocord/hiyocord-packages/commit/3d479ea8a2521fb64ab6bb4b416c2c2b4ef85b40) Thanks [@kurages](https://github.com/kurages)! - 遅延応答用にbuilderを受け取れるように変更

## 0.3.1

### Patch Changes

- [`a77bf50`](https://github.com/hiyocord/hiyocord-packages/commit/a77bf5074d207bbc53ac26ccf70b29dce515c139) Thanks [@kurages](https://github.com/kurages)! - refactor: enhance interaction handler types and registry structure

## 0.3.0

### Minor Changes

- [`c37b657`](https://github.com/hiyocord/hiyocord-packages/commit/c37b657c5ec3f0c35a6755e37229559573c4a3da) Thanks [@kurages](https://github.com/kurages)! - refactor: update imports to use discord-api-types/v10 and remove deprecated types

### Patch Changes

- [#120](https://github.com/hiyocord/hiyocord-packages/pull/120) [`50630c0`](https://github.com/hiyocord/hiyocord-packages/commit/50630c028218246c102dd313c9ac5f22e1231661) Thanks [@kurages](https://github.com/kurages)! - eslint設定

## 0.2.2

### Patch Changes

- [`4ccb9e6`](https://github.com/hiyocord/hiyocord-packages/commit/4ccb9e6e62cd6c6347762fff5c9c171bc819e9ae) Thanks [@kurages](https://github.com/kurages)! - export types for interaction handlers and registries in index files

## 0.2.1

### Patch Changes

- [`437ebe6`](https://github.com/hiyocord/hiyocord-packages/commit/437ebe6978c1dfadaaea809a447134fc700faf03) Thanks [@kurages](https://github.com/kurages)! - fix filename

## 0.2.0

### Minor Changes

- [#42](https://github.com/hiyocord/hiyocord-packages/pull/42) [`8260dee`](https://github.com/hiyocord/hiyocord-packages/commit/8260deeca861d1deb75479f87ec14427d46663c3) Thanks [@kurages](https://github.com/kurages)! - ギルドコマンドを登録できるようにする

## 0.1.0

### Minor Changes

- [#40](https://github.com/hiyocord/hiyocord-packages/pull/40) [`6137f5e`](https://github.com/hiyocord/hiyocord-packages/commit/6137f5e0b10c21dfd1c7fe6b8a1d679970c3631b) Thanks [@kurages](https://github.com/kurages)! - defer系のbuilderでbuildに実際のレスポンスを返すメソッドを渡したい

## 0.0.6

### Patch Changes

- [`0bbd44a`](https://github.com/hiyocord/hiyocord-packages/commit/0bbd44a794d663bc323ae8eebabf74b260992bd5) Thanks [@kurages](https://github.com/kurages)! - add tsconfig package

## 0.0.5

### Patch Changes

- [#32](https://github.com/hiyocord/hiyocord-packages/pull/32) [`3ff722d`](https://github.com/hiyocord/hiyocord-packages/commit/3ff722ddcbd1ed270e224ea8756388f079df8780) Thanks [@kurages](https://github.com/kurages)! - tsconfig共通化に伴う出力形式変更

## 0.0.4

### Patch Changes

- [#30](https://github.com/hiyocord/hiyocord-packages/pull/30) [`46b0d4e`](https://github.com/hiyocord/hiyocord-packages/commit/46b0d4ea4cfac9ce9754bf031a133b32681a8248) Thanks [@kurages](https://github.com/kurages)! - ハンドラーリゾルバの不具合解消

## 0.0.3

### Patch Changes

- [#28](https://github.com/hiyocord/hiyocord-packages/pull/28) [`3797269`](https://github.com/hiyocord/hiyocord-packages/commit/3797269022f7b42a27b367c47cb6c89a001326a7) Thanks [@kurages](https://github.com/kurages)! - - インタラクションレスポンスビルダーでtypeを指定するのをやめる
  - ハンドラーリゾルバをインタラクションタイプごとに定義する

## 0.0.2

### Patch Changes

- [#22](https://github.com/hiyocord/hiyocord-packages/pull/22) [`7d3f181`](https://github.com/hiyocord/hiyocord-packages/commit/7d3f181adc9d77a39a1fafe7db5fb9835b862fe4) Thanks [@kurages](https://github.com/kurages)! - initial release
