class TokenBucket {
    private tokens: number;
    private lastRefill: number;

    constructor(private capacity: number, private refillRate: number){
        this.tokens = capacity;
        this.lastRefill = Date.now();
    }

    
}