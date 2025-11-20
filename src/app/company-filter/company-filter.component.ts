import { Component, Output, EventEmitter, Input, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-company-filter',
  templateUrl: './company-filter.component.html',
  styleUrls: ['./company-filter.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule]
})
export class CompanyFilterComponent implements OnInit {
  @Input() types: string[] = [];
  @Input() industries: string[] = [];
  @Output() filter = new EventEmitter<{ name: string; type: string; industry: string }>();

  filterForm = new FormGroup({
    name: new FormControl(''),
    type: new FormControl(''),
    industry: new FormControl(''),
  });

  ngOnInit() {
    this.filterForm.valueChanges.subscribe(value => {
      this.filter.emit(value as { name: string; type: string; industry: string });
    });
  }
}
