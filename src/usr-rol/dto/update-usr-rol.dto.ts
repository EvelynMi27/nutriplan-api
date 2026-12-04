import { PartialType } from '@nestjs/mapped-types';
import { CreateUsrRolDto } from './create-usr-rol.dto.js';

export class UpdateUsrRolDto extends PartialType(CreateUsrRolDto) {}
