import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-company-item',
  templateUrl: './company-item.component.html',
  styleUrls: ['./company-item.component.scss'],
  standalone: true,
  imports: [RouterLink]
})
export class CompanyItemComponent {
  @Input() company!: {
    id: number | string;
    business_name: string;
    suffix?: string;
    logo?: string;
    industry?: string;
    type?: string;
  };

  defaultLogo = 'https://i.pinimg.com/736x/8c/b6/1f/8cb61f5c432e146e4b9aad26cc5effbb.jpg';

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = this.defaultLogo;
  }
}
