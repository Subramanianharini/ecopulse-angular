import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  protected readonly Math = Math;

  // Tab State Controller Signal (Toggles between 'calculator', 'insights', 'marketplace')
  currentTab = signal<string>('calculator');

  // Core Application Signals
  diet = signal<string>('omnivore');
  commute = signal<string>('gasoline');
  distance = signal<number>(30);
  energy = signal<string>('standard');
  showModal = signal<boolean>(false);

  // Read-only factor lookup configurations
  private readonly dietValues: Record<string, number> = { omnivore: 2.5, 'low-meat': 1.7, vegetarian: 1.2, vegan: 0.7 };
  private readonly energyValues: Record<string, number> = { standard: 3.2, partial: 1.6, renewable: 0.1 };

  // Computed Values (Optimized reactive tracking)
  annualCommute = computed(() => {
    let commuteFactor = 0;
    if (this.commute() === 'gasoline') commuteFactor = 0.40;
    else if (this.commute() === 'ev') commuteFactor = 0.12;
    else if (this.commute() === 'transit') commuteFactor = 0.06;

    return (this.distance() * 52 * commuteFactor) / 1000;
  });

  footprint = computed(() => {
    const total = this.dietValues[this.diet()] + this.energyValues[this.energy()] + this.annualCommute();
    return parseFloat(total.toFixed(1));
  });

  insight = computed(() => {
    const commuteImpact = this.annualCommute();
    const dietImpact = this.dietValues[this.diet()];
    const energyImpact = this.energyValues[this.energy()];

    if (commuteImpact >= dietImpact && commuteImpact >= energyImpact) {
      return "Your commute is your highest factor. Swapping one car trip a week for public transit cuts transit emissions by 15%.";
    } else if (dietImpact >= energyImpact) {
      return "Food choices drive your score. Trying out a plant-based lunch three days a week saves up to 400kg of CO₂ yearly.";
    } else {
      return "Home utility usage is your main footprint driver. Switching off standby appliances saves clean grid space.";
    }
  });

  // Modal State Mutation
  toggleModal(value: boolean): void {
    this.showModal.set(value);
  }
}