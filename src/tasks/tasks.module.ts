import { MiddlewareConsumer, Module } from '@nestjs/common';
import { TasksService } from './services/tasks.service';
import { TasksController } from './controllers/tasks.controller';
import { ApiAuthMiddleware } from '../security/api-auth.middleware';

@Module({
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ApiAuthMiddleware).forRoutes(TasksController);
  }
}
