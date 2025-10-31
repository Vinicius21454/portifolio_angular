import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Home }  from './home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, Home],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('portfolio');
}
