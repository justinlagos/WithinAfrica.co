import { ClassConstructor } from 'class-transformer';
import { ValidationError } from 'class-validator';
export declare class Guard {
    protected static extractAndThrowError(errors: ValidationError[]): any;
    protected static validateAndError(data: any): {
        errMsg: any;
    };
    static validate<C, P>(validationClass: ClassConstructor<C>, props: P): {
        errMsg: any;
    };
}
