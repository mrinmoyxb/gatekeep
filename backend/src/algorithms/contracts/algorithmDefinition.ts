import { AlgorithmType } from "../../core/core.types";

export interface AlgorithmDefinition<TConfig, TState>{
    readonly name: AlgorithmType;

}