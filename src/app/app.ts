import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Firebase } from './services/firebase';
import { Theme } from './services/theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(
    private firebaseService: Firebase, 
    private themeService: Theme) {
      if(localStorage.getItem("theme")) {
        this.themeService.currentTheme = localStorage.getItem("theme") as "dark" | "light";
      } else {
        this.themeService.currentTheme = "light"
      }
  }
  protected readonly title = signal('ascension-system');
}
