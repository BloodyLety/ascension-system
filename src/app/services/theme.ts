import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Theme {
  private _currentTheme: "dark" | "light" = "light"

  public toggleTheme(): void {
    // if(this._currentTheme == "light") {
    //   this.currentTheme = "dark"
    // } else {
    //   this.currentTheme = "light"
    // }
    this.currentTheme = this.currentTheme == "light" ? "dark" : "light"
    }
  
  get currentTheme() {
    return this._currentTheme;
  }

  set currentTheme(value: "dark" | "light") {
    this._currentTheme = value;
    this.applyTheme();
  }

  get themeIcon() {
    return this.currentTheme == "light" ? "dark_mode" : "light_mode"
  }

  private applyTheme(): void {
    const body = document.body;
    if (this.currentTheme == "light") {
      body.classList.add("light-theme");
      body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    } else {
      body.classList.add("dark-theme");
      body.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
    }
  }
}
