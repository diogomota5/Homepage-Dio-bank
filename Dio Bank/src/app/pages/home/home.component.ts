import { Component } from '@angular/core';
import { HeaderComponent } from "../../components/header/header.component";
import { TelaLoginComponent } from "../../components/tela-login/tela-login.component";

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, TelaLoginComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
