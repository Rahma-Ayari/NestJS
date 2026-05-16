import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private status = 'OFF';

  start(): string {
    this.status = 'ON';
    return 'Moteur démarré';
  }

  getStatus(): string {
    return this.status;
  }
}