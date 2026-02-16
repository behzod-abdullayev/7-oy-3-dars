import { IsString, Length } from "class-validator";

export class CreateArticleDto {
    @IsString()
    @Length(3, 500)
    heading: string;

@IsString()
@Length(20, 20000)
    body: string;

@IsString()
@Length(10, 5000)
    backgroundImage: string;
}
