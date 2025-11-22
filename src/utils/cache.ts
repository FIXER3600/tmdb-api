type CacheEntry<T> = { value: T; expiresAt: number };
export class MemoryCache {
  private store = new Map<string, CacheEntry<any>>();
  constructor(private ttlMs: number) {}
  get<T>(key: string): T | null {
    const e = this.store.get(key);
    if (!e) return null;
    if (Date.now() > e.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return e.value as T;
  }
  set<T>(key: string, value: T) {
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }
}

