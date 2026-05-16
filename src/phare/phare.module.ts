import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { PhareRepository } from './phare.repository';
import { PhareController } from './phare.controller';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule],
  providers: [PhareService, PhareRepository],
  controllers: [PhareController],
  exports: [PhareService],
})
export class PhareModule {}