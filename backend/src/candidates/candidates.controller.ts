import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from "@nestjs/swagger";
import { CandidatesService } from "./candidates.service";
import { CreateCandidateDto } from "./dto/create-candidate.dto";
import { CandidateResponseDto } from "./dto/candidate-response.dto";

@ApiTags("candidates")
@Controller("api/candidates")
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor("file"))
  @ApiOperation({
    summary: "Create candidate from form data and Excel file",
    description:
      "Upload an Excel file with one row of candidate data (seniority, years, availability) along with name and surname from the form. File must contain exactly one data row.",
  })
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      required: ["name", "surname", "file"],
      properties: {
        name: {
          type: "string",
          description: "Candidate first name",
          example: "Loy",
        },
        surname: {
          type: "string",
          description: "Candidate surname",
          example: "Ramirez",
        },
        file: {
          type: "string",
          format: "binary",
          description:
            "Excel file (.xls or .xlsx) with exactly one row containing: Seniority, Years, Availability",
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: "Candidate created successfully",
    type: [CandidateResponseDto],
  })
  @ApiResponse({
    status: 400,
    description:
      "Bad request - Invalid file format, data, or multiple rows in Excel file",
  })
  async create(
    @Body() createCandidateDto: CreateCandidateDto,
    @UploadedFile() file: Express.Multer.File
  ): Promise<CandidateResponseDto[]> {
    return this.candidatesService.create(createCandidateDto, file);
  }

  @Get()
  @ApiOperation({
    summary: "Get all candidates",
    description: "Retrieve all candidates from the database",
  })
  @ApiResponse({
    status: 200,
    description: "List of all candidates",
    type: [CandidateResponseDto],
  })
  async findAll(): Promise<CandidateResponseDto[]> {
    return this.candidatesService.findAll();
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: "Delete a candidate",
    description: "Delete a candidate by ID",
  })
  @ApiResponse({
    status: 204,
    description: "Candidate deleted successfully",
  })
  @ApiResponse({
    status: 404,
    description: "Candidate not found",
  })
  async remove(@Param("id") id: string): Promise<void> {
    return this.candidatesService.remove(id);
  }
}
