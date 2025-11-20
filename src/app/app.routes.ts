import { Routes } from '@angular/router';
import { CompanyDetailComponent } from './company-detail/company-detail.component';
import { CompanyYandexMapComponent } from './company-yandex-map/company-yandex-map.component';
import { CompanyListComponent } from './company-list/company-list.component';
import { LayoutComponent } from './layout/layout.component';


export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: CompanyListComponent },
      { path: 'detail/:id', component: CompanyDetailComponent },
      { path: 'map', component: CompanyYandexMapComponent },
    ]
  }
];
