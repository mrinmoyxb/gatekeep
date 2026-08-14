interface RateLimiterResults {
    allowed: boolean;
    current: number;
    remaining: number;
    restTimeMs: number;
}

interface RateLimiterOptions {
    limit: number;
    windowMs: number;
}

export class RateLimiter{
    private readonly limit: number;
    private readonly windowMs: number;
    private readonly storage = new Map<string, {count: number, windowStart: number}>();

    constructor(options: RateLimiterOptions){
        this.limit = options.limit;
        this.windowMs = options.windowMs;
    }

    public check(key: string): RateLimiterResults {
        const now = Date.now();
        const currentWindowStart = Math.floor(now/this.windowMs) * this.windowMs;
        const resetTimeMs = currentWindowStart + this.windowMs;

        const record = this.storage.get(key);
        this.storage.set(key, {count: 1, windowStart: currentWindowStart});
        return {}
    }
}