import { PartialType } from '@nestjs/mapped-types';
import { CreateTpoRestDto } from './create-tpo-rest.dto.js';

export class UpdateTpoRestDto extends PartialType(CreateTpoRestDto) {}
