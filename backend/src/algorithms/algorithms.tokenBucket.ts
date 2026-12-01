class TokenBucket {
    private readonly capacity: number;
    private readonly refillRate: number;
    currentTokens: number;
    lastRefillTimeStamp: number;

    constructor(capacity: number, refillRate: number){
        if(!Number.isFinite(capacity) || capacity <=0){
            throw new Error("invalid capacity");
        }
        if(refillRate <=0){
            throw new Error("invalid refill rate");
        }

        this.capacity = capacity;
        this.refillRate = refillRate;
        this.currentTokens = capacity;
        this.lastRefillTimeStamp = performance.now();
    }

    refill(){
        let currentTime = performance.now();
        let elapsedTime = (currentTime - this.lastRefillTimeStamp)/1000;
        const newTokens = this.refillRate * elapsedTime;

        this.currentTokens = Math.min(this.capacity, this.currentTokens + newTokens);
        this.lastRefillTimeStamp = currentTime;
    }

    consume(requestCost: number){
        if(!Number.isFinite(requestCost) || requestCost <=0 || requestCost > this.capacity){
            throw new Error("invalid request cost");
        }

        this.refill();
        if(requestCost <= 0){
            throw new Error(`request is invalid`);
        }

        if(this.currentTokens >= requestCost){
            this.currentTokens = this.currentTokens - requestCost;
            return true;
        }else{
            return false;
        }
    }

    calculateRetryAfter(requestCost: number){
        let missingTokens = Math.max(0, requestCost - this.currentTokens);
        return missingTokens/this.refillRate;
    }
}