export declare class Result<T> {
    isSuccess: boolean;
    isFailure: boolean;
    error: T | string;
    private _value;
    constructor(isSuccess: boolean, error?: T | string, value?: T);
    getValue(): T;
    errorValue(): T;
    static ok<U>(value?: U): Result<U>;
    static fail<U>(error: any): Result<U>;
    static combine(results: Result<any>[]): Result<any>;
}
export type Either<L, A> = Left<L, A> | Right<L, A>;
export declare class Left<L, A> {
    readonly value: L;
    constructor(value: L);
    isLeft(): this is Left<L, A>;
    isRight(): this is Right<L, A>;
}
export declare class Right<L, A> {
    readonly value: A;
    constructor(value: A);
    isLeft(): this is Left<L, A>;
    isRight(): this is Right<L, A>;
}
export declare const left: <L, A>(l: L) => Either<L, A>;
export declare const right: <L, A>(a: A) => Either<L, A>;
