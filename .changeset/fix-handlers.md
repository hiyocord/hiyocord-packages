---
"@hiyocord/discord-interaction-client": patch
---

0.6.0の不具合を直す。

- `SimpleInteractionHandlerResolver` が、メッセージコンポーネントとモーダルを処理しない
- ハンドラーで `getOption` や `getRole` などを呼び出すとエラーになる
- Pingの応答の形式が正しくない

`createMessageComponent`、`createModal`、`createMessageCommand`、`createUserCommand` でも、環境変数の型を指定できるようにする。
