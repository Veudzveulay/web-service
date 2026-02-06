import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { TasksService } from '../services/tasks.service';
import { CreateTaskDto } from '../models/create-task.dto';
import { UpdateTaskDto } from '../models/update-task.dto';

@ApiTags('Tasks')
@ApiSecurity('API_AUTH_TOKEN')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ description: 'Returns the list of all tasks' })
  findAll() {
    return this.tasksService.findAll();
  }

  @Get('title/:title')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ description: 'Returns a single task found by title' })
  @ApiNotFoundResponse({ description: 'Task with the given title was not found' })
  @ApiParam({
    name: 'title',
    description: 'The title of the task to retrieve',
    example: 'Finish the TP Final',
  })
  findByTitle(@Param('title') title: string) {
    return this.tasksService.findByTitle(title);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ description: 'The task has been successfully created' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'The task has been successfully updated' })
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  @ApiNotFoundResponse({ description: 'Task with the given id was not found' })
  @ApiParam({ name: 'id', description: 'The id of the task to update', example: 1 })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ description: 'The task has been successfully deleted' })
  @ApiNotFoundResponse({ description: 'Task with the given id was not found' })
  @ApiParam({ name: 'id', description: 'The id of the task to delete', example: 1 })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.delete(id);
  }
}
