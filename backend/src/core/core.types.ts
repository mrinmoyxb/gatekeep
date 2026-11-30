export type AlgorithmType = "fixed-window" | "sliding-window" | "sliding-window-log" | "token-bucket" | "leaky-bucket" | "gcra";
export type StoreType = "memory" | "redis" | "postgres";
export type DecisionStatus = "allowed" | "rejected"

export interface RateLimitDecision {
    allowed: boolean;
    limit: number;
    remaining: number;
    consumed: number;
    resetAt: number;
    retryAfter: number;
    policyId: string;
    algorithm: AlgorithmType;
    source: "primary" | "fallback";
}

