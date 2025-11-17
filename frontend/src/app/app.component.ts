import { Component, ViewChild } from "@angular/core";
import { CandidateTableComponent } from "./components/candidate-table/candidate-table.component";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  title = "Santander test";

  @ViewChild(CandidateTableComponent) candidateTable!: CandidateTableComponent;

  onCandidatesAdded(): void {
    if (this.candidateTable) {
      this.candidateTable.loadCandidates();
    }
  }
}
