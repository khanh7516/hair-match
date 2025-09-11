import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return structured data object', () => {
      const result = appController.getHello();
      expect(result).toEqual({
        message: 'Hello World!',
        version: '1.0.0',
        status: 'active'
      });
    });
  });
});
