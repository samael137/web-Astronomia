import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-jupiter',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './jupiter.html',
  styleUrl: './jupiter.css'
})
export class Jupiter {
  constructor() { }
}