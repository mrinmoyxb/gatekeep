interface RateLimiterOptions {
    limit: number;
    windowMs: number;
}

interface RateLimiterResult {
    allowed: boolean;
    current: number;
    remaining: number;
    resetTimeMs: number;
}

export class FixedWindowRateLimiter{
    private readonly limit: number;
    private readonly windowMs: number;
    private readonly storage = new Map<string, { count: number, windowStart: number }>();

    constructor(options: RateLimiterOptions){
        this.limit = options.limit;
        this.windowMs = options.windowMs;
    }

    public check(key: string): RateLimiterResult {
        const now = Date.now();
        const currentWindowStart = Math.floor(now/this.windowMs) * this.windowMs;
        const resetTimeMs = currentWindowStart + this.windowMs;

        const record = this.storage.get(key);

        if(!record || record.windowStart !== currentWindowStart){
            this.storage.set(key, {count: 1, windowStart: currentWindowStart});
            return {
                allowed: true,
                current: 1,
                remaining: this.limit - 1,
                resetTimeMs
            };
        }

        if(record.count >= this.limit){
            return {
                allowed: false,
                current: record.count,
                remaining: 0,
                resetTimeMs
            };
        }

        record.count += 1;
        this.storage.set(key, record);

        return {
            allowed: true,
            current: record.count,
            remaining: this.limit - record.count,
            resetTimeMs
        };
    }

    public cleanup(): void {
        const now = Date.now();
        const currentWindowStart = Math.floor(now/this.windowMs) * this.windowMs;
        for(const [key, value] of this.storage.entries()){
            if(value.windowStart < currentWindowStart){
                this.storage.delete(key);
            }
        }

    }
}

