import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostCardComponent } from './shared/components/post-card/post-card.component';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { MobileCardComponent } from './shared/components/mobile-card/mobile-card.component';
import { MobileDashboardComponent } from './shared/components/mobile-dashboard/mobile-dashboard.component';
import { MovieCardComponent } from './shared/components/movie-card/movie-card.component';
import { MovieDashboardComponent } from './shared/components/movie-dashboard/movie-dashboard.component';


@NgModule({
  declarations: [
    AppComponent,
    PostCardComponent,
    PostDashboardComponent,
    MobileCardComponent,
    MobileDashboardComponent,
    MovieCardComponent,
    MovieDashboardComponent,
    ],

  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
