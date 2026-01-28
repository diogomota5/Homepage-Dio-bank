import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-input-field',
  imports: [],
  templateUrl: './input-field.component.html',
  styleUrl: './input-field.component.css'
})
export class InputFieldComponent implements OnInit {
  @Input()
  icon: string = '';
  @Input()
  type: string = '';
  @Input()
  placeholder: string = '';
  constructor() { }

  ngOnInit(): void {
  }

}
