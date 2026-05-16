import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class PhareService {
  constructor(
    private phareRepo: PhareRepository,
    private generateurService: GenerateurService,
  ) {}

  turnOnLight(): string {
    const power = this.generateurService.generateElectricity();

    return `${power} -> ${this.phareRepo.turnOn()}`;
  }
}