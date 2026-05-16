import { Injectable } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
  constructor(
    private vehiculeRepo: VehiculeRepository,
    private moteurService: MoteurService,
    private generateurService: GenerateurService,
    private phareService: PhareService,
    private audioService: AudioService,
  ) {}

  operateVehicle() {
    return {
      moteur: this.moteurService.startEngine(),
      generateur: this.generateurService.generateElectricity(),
      phare: this.phareService.turnOnLight(),
      audio: this.audioService.play(),
      vehicule: this.vehiculeRepo.operate(),
    };
  }
}