import type { PluginDescriptor, PluginInput, PluginHooks } from "@ericsanchezok/synergy-plugin"
import { generate_uuid, hash_text, encode_base64, generate_password } from "./tools"

export const plugin: PluginDescriptor = {
  id: "synergy-uuid-plus",
  name: "synergy-uuid-plus",
  async init(_input: PluginInput): Promise<PluginHooks> {
    return {
      tool: {
        generate_uuid,
        hash_text,
        encode_base64,
        generate_password,
      },
    }
  },
}

export default plugin
