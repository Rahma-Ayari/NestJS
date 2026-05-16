import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private moteurRepo: MoteurRepository) {}

  startEngine(): string {
    return this.moteurRepo.start();
  }

  getEngineStatus(): string {
    return this.moteurRepo.getStatus();
  }
}