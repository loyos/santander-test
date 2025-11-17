import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, MinLength } from "class-validator";

export class CreateCandidateDto {
  @ApiProperty({
    description: "Candidate first name",
    example: "Loy",
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  name: string;

  @ApiProperty({
    description: "Candidate surname",
    example: "Ramirez",
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  surname: string;
}
