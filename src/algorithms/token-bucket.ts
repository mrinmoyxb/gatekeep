class TokenBucket{
    private tokens: number;
    private lastRefill: number;

    constructor(private readonly capacity: number, private readonly refillRatePerSec: number){
        this.tokens = capacity;
        this.lastRefill = Date.now();
    }

    private refill(): void {
        const now = Date.now();
        const elapsedSec = (now -  this.lastRefill)/1000;
        const newTokens = elapsedSec * this.refillRatePerSec;

        if(newTokens > 0){
            this.tokens = Math.min(this.capacity, this.tokens + newTokens);
            this.lastRefill = now;
        }
    }

    tryConsume(n: number = 1): boolean{
        this.refill();
        if(this.tokens >= n){
            this.tokens -= n;
            return true;
        }
        return false;
    }

    timeUntilAvailable(n: number = 1): number {
        this.refill();
        if(this.tokens >= n) return 0;
        const deficit = n - this.tokens;
        return (deficit / this.refillRatePerSec) * 1000;
    }
}

const limiter = new TokenBucket(10, 2);
if(limiter.tryConsume()) console.log("request allowed");
else console.log("rate limited, retry after", limiter.timeUntilAvailable(), "ms");