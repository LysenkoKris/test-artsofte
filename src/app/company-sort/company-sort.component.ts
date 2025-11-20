import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-company-sort',
  templateUrl: './company-sort.component.html',
  styleUrls: ['./company-sort.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class CompanySortComponent {
  @Output() sort = new EventEmitter<string>();
  sortField = '';

  sortFields = [
    { value: '', label: 'Без сортировки' },
    { value: 'business_name', label: 'Название' },
    { value: 'type', label: 'Тип' },
    { value: 'industry', label: 'Вид деятельности' }
  ];

  onSelect(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.sortField = value;
    this.sort.emit(value);
  }
}
