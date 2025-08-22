import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()]
};
