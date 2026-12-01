class TokenBucket {
    capacity: number;
    refillRate: number;
    currentTokens: number;
    lastRefillTimeStamp: number;

    constructor(capacity: number, refillRate: number){
        if(capacity <= 0){
            throw new Error(`the value of capacity can't be ${capacity} or less than 0`);
        }
        if(refillRate <=0){
            throw new Error(`the value of refill rate can't be ${refillRate} or less than 0`);
        }
        this.capacity = capacity;
        this.refillRate = refillRate;
        this.currentTokens = capacity;
        this.lastRefillTimeStamp = Date.now();
    }

    refill(){
        let currentTime = Date.now();
        let elapsedTime = currentTime - this.lastRefillTimeStamp;
        const newTokens = this.refillRate * elapsedTime;
        this.currentTokens = Math.min(this.capacity, this.currentTokens + newTokens);
        this.lastRefillTimeStamp = currentTime;
    }

    consume(requestCost: number){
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
        let missingTokens = requestCost - this.currentTokens;
        let retryAfter = missingTokens/this.refillRate;
        return retryAfter;
    }

    
}