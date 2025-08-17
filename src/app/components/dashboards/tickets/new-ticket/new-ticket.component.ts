import { AfterViewInit, Component, ElementRef, viewChild } from '@angular/core';
import { ButtonComponent } from '../../../../shared/button/button.component';
import { ControlComponent } from '../../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css',
})
export class NewTicketComponent implements AfterViewInit {
  private form = viewChild<ElementRef<HTMLFormElement>>('form');

  onSubmit(title: string, textInput: string) {
    console.log(
      'Ticket submitted with title:',
      title + ' and text:',
      textInput
    );

    // Reset the form after submission
    this.form()?.nativeElement.reset();
  }

  // Access the form element after the view has been initialized
  ngAfterViewInit() {
    console.log('Form element:', this.form()?.nativeElement);
  }
}
