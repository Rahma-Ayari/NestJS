import { Module, Global } from '@nestjs/common';
import { MoteurService } from './moteur.service';
import { MoteurRepository } from './moteur.repository';
import { MoteurController } from './moteur.controller';

@Global()
@Module({
  providers: [MoteurService, MoteurRepository],
  controllers: [MoteurController],
  exports: [MoteurService, MoteurRepository],
})
export class MoteurModule {}