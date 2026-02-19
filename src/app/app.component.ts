import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./components/components/header/header.component";
import { MainContentComponent } from "./components/components/main-content/main-content.component";
import { TaskListSectionComponent } from "./components/components/task-list-section/task-list-section.component";

@Component({
  selector: "app-root",
  imports: [HeaderComponent, MainContentComponent, TaskListSectionComponent],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  title = "projeto-go-task";
}
