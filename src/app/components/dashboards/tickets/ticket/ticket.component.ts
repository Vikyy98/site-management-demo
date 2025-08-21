import { Component, input, OnChanges, output, signal } from '@angular/core';
import { Ticket } from '../../../../model/ticket.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css',
})
export class TicketComponent {
  ticket = input.required<Ticket>();
  isTicketVisible = signal<boolean>(false);
  isTicketCompleted = output<string>();

  onToggleTicket() {
    this.isTicketVisible.set(!this.isTicketVisible());
  }

  onMarkCompleted() {
    this.isTicketCompleted.emit(this.ticket().id);
    this.isTicketVisible.set(false); // Hide the ticket after marking it as completed
  }
}
