# synergy-uuid-plus

ID, hash, encoding, and password generation utilities for Synergy.

## Tools

| Tool | Description |
|------|-------------|
| `generate_uuid` | Generate v4 (random) or v7 (time-sortable) UUIDs |
| `hash_text` | Compute SHA-256, SHA-1, or MD5 hash of input text |
| `encode_base64` | Encode or decode Base64 strings |
| `generate_password` | Generate cryptographically secure random passwords |

## Permissions

This plugin requires no special permissions — all operations are pure computation.

## Development

```bash
bun install
bun run validate
bun run build
bun run pack
bun run sign synergy-uuid-plus-0.1.0.synergy-plugin.tgz
bun run publish:market
```
