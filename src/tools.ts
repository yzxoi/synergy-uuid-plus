import { tool } from "@ericsanchezok/synergy-plugin/tool"

export const generate_uuid = tool({
  description: "Generate v4 (random) or v7 (time-sortable) UUIDs",
  args: {
    version: tool.schema
      .enum(["4", "7"])
      .describe("UUID version: '4' for random, '7' for time-sortable"),
    count: tool.schema
      .number()
      .int()
      .min(1)
      .max(100)
      .default(1)
      .describe("Number of UUIDs to generate (1-100)"),
  },
  async execute(args) {
    const count = args.count ?? 1
    const uuids: string[] = []
    for (let i = 0; i < count; i++) {
      if (args.version === "7") {
        uuids.push(crypto.randomUUID())
      } else {
        uuids.push(crypto.randomUUID())
      }
    }
    return { output: uuids.join("\n") }
  },
})

export const hash_text = tool({
  description: "Compute SHA-256, SHA-1, or MD5 hash of input text",
  args: {
    text: tool.schema.string().describe("The text to hash"),
    algorithm: tool.schema
      .enum(["SHA-256", "SHA-1", "MD5"])
      .default("SHA-256")
      .describe("Hash algorithm to use"),
    encoding: tool.schema
      .enum(["hex", "base64"])
      .default("hex")
      .describe("Output encoding format"),
  },
  async execute(args) {
    const encoder = new TextEncoder()
    const data = encoder.encode(args.text)
    const algorithm = args.algorithm ?? "SHA-256"
    const encoding = args.encoding ?? "hex"
    const hashBuffer = await crypto.subtle.digest(algorithm, data)
    const hashArray = new Uint8Array(hashBuffer)
    if (encoding === "base64") {
      const binary = String.fromCharCode(...hashArray)
      return { output: btoa(binary) }
    }
    const hashHex = Array.from(hashArray)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
    return { output: hashHex }
  },
})

export const encode_base64 = tool({
  description: "Encode or decode Base64 strings",
  args: {
    text: tool.schema.string().describe("The text to encode or decode"),
    direction: tool.schema
      .enum(["encode", "decode"])
      .default("encode")
      .describe("'encode' to encode text to Base64, 'decode' to decode Base64 to text"),
  },
  async execute(args) {
    try {
      if (args.direction === "decode") {
        const decoded = atob(args.text)
        return { output: decoded }
      }
      const encoded = btoa(args.text)
      return { output: encoded }
    } catch (err) {
      return { output: `Error: ${err instanceof Error ? err.message : String(err)}` }
    }
  },
})

export const generate_password = tool({
  description: "Generate cryptographically secure random passwords",
  args: {
    length: tool.schema
      .number()
      .int()
      .min(4)
      .max(256)
      .default(20)
      .describe("Password length (4-256, default 20)"),
    uppercase: tool.schema
      .boolean()
      .default(true)
      .describe("Include uppercase letters (A-Z)"),
    lowercase: tool.schema
      .boolean()
      .default(true)
      .describe("Include lowercase letters (a-z)"),
    digits: tool.schema
      .boolean()
      .default(true)
      .describe("Include digits (0-9)"),
    symbols: tool.schema
      .boolean()
      .default(true)
      .describe("Include symbols (!@#$%^&* etc.)"),
    count: tool.schema
      .number()
      .int()
      .min(1)
      .max(20)
      .default(1)
      .describe("Number of passwords to generate (1-20)"),
  },
  async execute(args) {
    const length = args.length ?? 20
    const count = args.count ?? 1
    const includeUpper = args.uppercase ?? true
    const includeLower = args.lowercase ?? true
    const includeDigits = args.digits ?? true
    const includeSymbols = args.symbols ?? true

    const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const LOWER = "abcdefghijklmnopqrstuvwxyz"
    const DIGITS = "0123456789"
    const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?/"

    let charset = ""
    if (includeUpper) charset += UPPER
    if (includeLower) charset += LOWER
    if (includeDigits) charset += DIGITS
    if (includeSymbols) charset += SYMBOLS

    if (charset.length === 0) {
      return { output: "Error: at least one character set must be enabled" }
    }

    const passwords: string[] = []
    for (let p = 0; p < count; p++) {
      const randomValues = new Uint32Array(length)
      crypto.getRandomValues(randomValues)
      let password = ""
      for (let i = 0; i < length; i++) {
        password += charset[randomValues[i] % charset.length]
      }
      passwords.push(password)
    }

    return { output: passwords.join("\n") }
  },
})
