import { Component } from '@angular/core';
import { InputFieldComponent } from "../input-field/input-field.component";

@Component({
  selector: 'app-tela-login',
  imports: [InputFieldComponent],
  templateUrl: './tela-login.component.html',
  styleUrl: './tela-login.component.css'
})
export class TelaLoginComponent {
  onClickBtn() {
    alert('Seja bem-vindo ao Dio Bank!');
  }

}
