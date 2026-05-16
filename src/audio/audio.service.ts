import { Injectable } from '@nestjs/common';
import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class AudioService {
  constructor(
    private audioRepo: AudioRepository,
    private generateurService: GenerateurService,
  ) {}

  play(): string {
    const power = this.generateurService.generateElectricity();

    return `${power} -> ${this.audioRepo.playMusic()}`;
  }
}