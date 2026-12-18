import { DurableObject } from "cloudflare:workers";

export class ClapCounterDurableObject extends DurableObject {
  getCount() {
    return this.ctx.storage.kv.get<number>("count") ?? 0;
  }

  increment() {
    const count = this.getCount() + 1;
    this.ctx.storage.kv.put("count", count);
    return count;
  }
}
