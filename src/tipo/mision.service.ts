import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Tipo } from "./entities/tipo.entity.js";
import { Repository } from "typeorm";
import { CreateTipoDto } from "./dto/create-tipo.dto.js";

@Injectable()
export class TipoService{
    constructor(
        @InjectRepository(Tipo)
        private readonly repo: Repository<Tipo>
    ){}

    create(dto:CreateTipoDto){
        return this.repo.save(this.repo.create(dto))
    }

    findAll(){
        return this.repo.find();
    }

    async findOne(id:number){
        const r = await this.repo.findOne({
            where:{id}
        });
        if (!r) throw new NotFoundException(`No existe tipo ${id}`);
        return r;
    }

    async update(id:number, dto:Partial<CreateTipoDto>){
        const r = await this.findOne(id);
        Object.assign(r, dto);
        return this.repo.save(r);
    }

    async remove(id:number){
        const r = await this.findOne(id);
        await this.repo.remove(r);
    }
}