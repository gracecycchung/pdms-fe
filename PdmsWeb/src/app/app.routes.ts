import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Pipelines } from './pages/build-deploy/pipelines/pipelines';
import { Deployments } from './pages/build-deploy/deployments/deployments';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Accounts } from './pages/settings/accounts/accounts';
import { Products } from './pages/settings/products/products';
import { Targets } from './pages/settings/targets/targets';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  {
    path: 'settings',
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'accounts' },
      { path: 'accounts', component: Accounts },
      { path: 'products', component: Products },
      { path: 'targets', component: Targets },
    ],
  },
  {
    path: 'build-deploy',
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'pipelines' },
      { path: 'pipelines', component: Pipelines },
      { path: 'deployments', component: Deployments },
    ],
  },
  { path: 'about', component: About },
];
