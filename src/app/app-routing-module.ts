import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: "dashboard",
    loadComponent: () => import("./gifs/pages/dashboard-page/dashboard-page"),
    children: [
      { path: "trending", loadComponent: () => import("./gifs/pages/trending-page/trending-page") },
      { path: "search", loadComponent: () => import("./gifs/pages/search-page/search-page")},
      { path: "**", redirectTo: "trending"},
    ],
  },
  { path: "**", redirectTo: "dashboard"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
