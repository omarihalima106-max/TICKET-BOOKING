import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type RouteOption = { from: string; to: string; time: string; duration: string; price: number };

const routes: RouteOption[] = [
  { from: 'Lagos', to: 'Ibadan', time: '08:30 AM', duration: '2h 15m', price: 850 },
  { from: 'Abuja', to: 'Kaduna', time: '10:00 AM', duration: '2h 05m', price: 1200 },
  { from: 'Enugu', to: 'Onitsha', time: '01:45 PM', duration: '1h 30m', price: 700 },
];

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-booking');
  protected readonly routes = routes;
  protected readonly selectedRoute = signal(0);
  protected readonly passengers = signal(1);
  protected readonly booked = signal(false);
  protected readonly route = computed(() => this.routes[this.selectedRoute()]);
  protected readonly total = computed(() => this.route().price * this.passengers());

  protected setRoute(value: string): void {
    this.selectedRoute.set(Number(value));
    this.booked.set(false);
  }

  protected adjustPassengers(amount: number): void {
    this.passengers.update((count) => Math.min(8, Math.max(1, count + amount)));
  }
}
