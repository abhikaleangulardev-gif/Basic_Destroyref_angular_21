import { Routes } from '@angular/router';
import { Banner } from './component/banner/banner';
import { Demo } from './component/demo/demo';

export const routes: Routes = [
    {path:'',redirectTo:'banner',pathMatch:'full'},
    {path:'banner',component:Banner},
    {path:'demo',component:Demo},
];
