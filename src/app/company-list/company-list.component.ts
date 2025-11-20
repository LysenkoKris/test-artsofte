import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../company.service';
import { CompanyItemComponent } from '../company-item/company-item.component';
import { CommonModule } from '@angular/common';
import { CompanySortComponent } from '../company-sort/company-sort.component';
import { CompanyFilterComponent } from '../company-filter/company-filter.component';


@Component({
  selector: 'app-company-list',
  templateUrl: './company-list.component.html',
  styleUrls: ['./company-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    CompanyItemComponent,
    CompanySortComponent,
    CompanyFilterComponent
  ]
})
export class CompanyListComponent implements OnInit {
  companies: any[] = [];
  filteredCompanies: any[] = [];
  types: string[] = [];
  industries: string[] = [];
  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.companyService.getCompanies().subscribe((response: any) => {
      this.companies = response.data;
      this.filteredCompanies = [...this.companies];
      this.types = Array.from(new Set(this.companies.map(c => c.type).filter(Boolean)));
      this.industries = Array.from(new Set(this.companies.map(c => c.industry).filter(Boolean)));
    });
  }

  onSort(field: string) {
    this.filteredCompanies.sort((a, b) => {
      const av = (a[field] || '').toLowerCase();
      const bv = (b[field] || '').toLowerCase();
      return av.localeCompare(bv);
    });
  }

  onFilter(filter: { name: string, type: string, industry: string }) {
    this.filteredCompanies = this.companies.filter(c =>
      (!filter.name || c.business_name?.toLowerCase().includes(filter.name.toLowerCase())) &&
      (!filter.type || c.type === filter.type) &&
      (!filter.industry || c.industry === filter.industry)
    );
  }
}
