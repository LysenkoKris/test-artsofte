import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CompanyService } from '../company.service';

@Component({
  selector: 'app-company-detail',
  templateUrl: './company-detail.component.html',
  styleUrls: ['./company-detail.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class CompanyDetailComponent {
  company: any = null;

  constructor(
    private route: ActivatedRoute,
    private companyService: CompanyService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.companyService.getCompanies().subscribe(response => {
      this.company = response.data.find((c: any) => String(c.id) === String(id));
    });
  }

  get formattedName() {
    if (!this.company) return '';
    const suffix = this.company.suffix ? this.company.suffix : '';
    const businessname = this.company.business_name || '';
    return `${suffix} "${businessname}"`;
  }
}
