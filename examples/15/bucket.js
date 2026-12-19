// A token bucket: up to `capacity` requests at once, refilled at `perSecond`.
export class TokenBucket {
  constructor(capacity, perSecond, now = () => performance.now()) {
    this.capacity = capacity;
    this.perSecond = perSecond;
    this.now = now;
    this.tokens = capacity;
    this.last = now();
  }

  take() {
    const time = this.now();
    const refill = ((time - this.last) / 1000) * this.perSecond;
    this.tokens = Math.min(this.capacity, this.tokens + refill);
    this.last = time;
    if (this.tokens < 1) return false; // empty: the caller must wait
    this.tokens -= 1;
    return true;
  }
}
