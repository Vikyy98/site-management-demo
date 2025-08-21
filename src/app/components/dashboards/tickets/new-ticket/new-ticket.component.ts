import {
  AfterViewInit,
  Component,
  ElementRef,
  output,
  viewChild,
} from '@angular/core';
import { ButtonComponent } from '../../../../shared/button/button.component';
import { ControlComponent } from '../../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';
import { Ticket } from '../../../../model/ticket.model';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css',
})
export class NewTicketComponent implements AfterViewInit {
  ticketDetails = output<Ticket>();
  private form = viewChild<ElementRef<HTMLFormElement>>('form');

  onSubmit(title: string, textInput: string) {
    this.ticketDetails.emit({
      id: Math.random().toString(), //
      title: title,
      request: textInput,
      status: 'open', // Default status for a new ticket
    });

    // Reset the form after submission
    this.form()?.nativeElement.reset();
  }

  // Access the form element after the view has been initialized
  ngAfterViewInit() {
    console.log('Form element:', this.form()?.nativeElement);
  }
}
