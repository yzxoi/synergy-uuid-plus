import type { Component } from "solid-js"

interface Props {
  tool: string
  output: string
  metadata?: Record<string, unknown>
}

const badge = (text: string) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 8px",
      "border-radius": "4px",
      "font-size": "11px",
      "font-weight": "600",
      background: "var(--bg-secondary, #f0f0f0)",
      color: "var(--text-secondary, #666)",
      "text-transform": "uppercase",
      "letter-spacing": "0.5px",
    }}
  >
    {text}
  </span>
)

const monospaceBlock = (text: string) => (
  <pre
    style={{
      margin: "8px 0 0 0",
      padding: "12px",
      background: "var(--bg-code, #1e1e1e)",
      color: "var(--text-code, #d4d4d4)",
      "border-radius": "6px",
      "font-family": "'JetBrains Mono', 'Fira Code', monospace",
      "font-size": "13px",
      "line-height": "1.6",
      overflow: "auto",
      "white-space": "pre-wrap",
      "word-break": "break-all",
    }}
  >
    {text}
  </pre>
)

const ToolRenderer: Component<Props> = (props) => {
  const label = () => {
    switch (props.tool) {
      case "generate_uuid":
        return "UUID"
      case "hash_text":
        return "Hash"
      case "encode_base64":
        return "Base64"
      case "generate_password":
        return "Password"
      default:
        return props.tool
    }
  }

  const icon = () => {
    switch (props.tool) {
      case "generate_uuid":
        return "🔑"
      case "hash_text":
        return "#️⃣"
      case "encode_base64":
        return "🔄"
      case "generate_password":
        return "🔐"
      default:
        return "⚙️"
    }
  }

  return (
    <div style={{ display: "flex", "flex-direction": "column", gap: "8px" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "8px" }}>
        <span style={{ "font-size": "16px" }}>{icon()}</span>
        {badge(label())}
      </div>
      {monospaceBlock(props.output)}
    </div>
  )
}

export default ToolRenderer
