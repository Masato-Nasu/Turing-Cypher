# Turing Cypher

**Turing Cypher** は、URLを1枚の Gray-Scott / reaction-diffusion 模様PNGに変換し、同じ合い言葉でURLへ戻せるPWAです。

生成されたPNGは、ただの装飾画像ではなく、復号用の情報を持った1枚の模様として扱います。

## 実行ページ

https://turing-cypher.pages.dev/


## URL examples

This build accepts ordinary http / https URLs within the one-pattern capacity:

```text
https://masato-lab.pages.dev/portfolio/multiverse
https://compe.japandesign.ne.jp/category/product/
```

## Screenshot

<p align="center">
  <img src="./screenshot1.png" alt="Turing Cypher screenshot" width="720">
</p>

## Features

- URLを1枚の模様PNGに変換
- PNGと同じ合い言葉からURLを復号
- 復号結果を大きく表示
- PNG保存名は `YYYYMMDD-HHMMSS-Turing-Cyper.png`
- 日本語 / English 切り替え
- PWA対応
- 白背景 + 黄緑アクセントのシンプルUI

## How to use

1. **模様を作る**  
   URLと合い言葉を入力して、「模様を作る」を押します。

2. **PNGを保存**  
   生成された模様をPNGとして保存します。

3. **URLに戻す**  
   保存したPNGを選び、作成時と同じ合い言葉を入力して読み出します。

## Concept

Information is not attached to the image.  
It inhabits the generative conditions from which the organic form emerges.

Turing Cypher は、QRコードやバーコードのような明示的な記号ではなく、反応拡散によって生まれる有機的な形の中に情報を宿す実験です。

## Tags

`#PWA` `#TuringCypher` `#ReactionDiffusion` `#GrayScott` `#VibeCoding`

## Security notice / 旧形式について

This experimental legacy format uses a deterministic passphrase-derived SHA-256 XOR stream and a truncated 24-bit HMAC verifier, without a per-message random salt/nonce or a password-hardening KDF. Reusing a passphrase repeats the stream. The verifier is not a modern authenticated-encryption tag. Do not use this version to protect confidential information, credentials, or private access links. A successful decode is not a cryptographic security guarantee.

Existing image format, key derivation and verifier are intentionally unchanged for compatibility. A stronger format must have a separate version and independent compatibility/security review. Input images are limited to 32 MiB and a maximum side of 4096 pixels. Password fields are masked and only results with a passing verifier are offered for copying. Image decoding itself is browser-dependent.
