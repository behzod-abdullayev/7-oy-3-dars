import { BaseEntity } from "src/database/base.entity";
import { Entity } from "typeorm";

@Entity({name: "article"})
export class Article extends BaseEntity {
    title: ""
}
