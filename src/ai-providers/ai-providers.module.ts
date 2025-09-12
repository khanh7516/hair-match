import { Module } from '@nestjs/common';
import { GeminiProvider } from './providers/gemini.provider';
import { RunwareProvider } from './providers/runware.provider';
import { WorkersAiProvider } from './providers/workersai.provider';
import { AiProvider } from './ai-provider.interface';

@Module({
providers: [
    GeminiProvider,
    RunwareProvider,
    WorkersAiProvider,
    {
      provide: 'AI_PROVIDERS',
      useFactory: (
        gemini: GeminiProvider,
        runware: RunwareProvider,
        workers: WorkersAiProvider,
      ): AiProvider[] => [gemini, runware, workers],
      inject: [GeminiProvider, RunwareProvider, WorkersAiProvider],
    },
  ],
  exports: ['AI_PROVIDERS'],
})
export class AiProvidersModule {}