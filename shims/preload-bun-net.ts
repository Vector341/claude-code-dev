/**
 * Bun's `net.BlockList` omits `addAddress` (Node has it). Some deps call it at load time.
 */
import { BlockList } from 'node:net'

const proto = BlockList.prototype as unknown as {
  addAddress?: (address: string, type: 'ipv4' | 'ipv6') => void
}

if (typeof proto.addAddress !== 'function') {
  proto.addAddress = function (
    this: InstanceType<typeof BlockList>,
    address: string,
    type: 'ipv4' | 'ipv6',
  ) {
    if (type === 'ipv4') {
      this.addSubnet(`${address}/32`, 32, 'ipv4')
      return
    }
    try {
      this.addSubnet(`${address}/128`, 128, 'ipv6')
    } catch {
      /* IPv6 loopback may not be fully supported; avoid crashing importers */
    }
  }
}
