import { Component } from '@angular/core';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { Ticket } from '../../../model/ticket.model';
import { TicketComponent } from './ticket/ticket.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
})
export class TicketsComponent {
  tickets: Ticket[] = [];
  getTicketDetails(newTicket: Ticket) {
    const ticket = {
      id: newTicket.id, // Generate a random ID
      title: newTicket.title,
      request: newTicket.request,
      status: newTicket.status, // Default status for a new ticket
    };

    this.tickets.push(ticket);
    console.log('New ticket added:', this.tickets);
  }

  updateTicketStatus(ticketId: string) {
    const ticket = this.tickets.find((t) => t.id === ticketId);
    if (ticket) {
      ticket.status = 'closed'; // Update the ticket status to closed
    } else {
      console.error(`Ticket with ID ${ticketId} not found.`);
    }
  }
}
