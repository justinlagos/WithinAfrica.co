import { Injectable } from '@nestjs/common';
import * as Enums from '../../libs/common/index';

@Injectable()
export class EnumsService {
  getEnum(enumName: string) {
    const targetEnum = Enums[enumName];
    if (!targetEnum) {
      throw new Error(`Enum "${enumName}" not found`);
    }
    return targetEnum;
  }

  getAllEnums() {
    return Enums;
  }
}
