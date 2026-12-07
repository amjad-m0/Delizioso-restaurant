import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  sent = false;

  // Demo only: this site has no backend, so nothing is sent anywhere.
  onSubmit(event: Event): void {
    event.preventDefault();
    this.sent = true;
  }
}
