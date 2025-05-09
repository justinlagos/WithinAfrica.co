// dto/update-toolkit-entry.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateToolkitEntryDto } from './create-toolkit-entry.dto';

export class UpdateToolkitEntryDto extends PartialType(CreateToolkitEntryDto) {}
