import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EntrepreneurComponent } from './entrepreneur/entrepreneur.component';
import { PaymentComponent } from './payment/payment.component';
import { FactureComponent } from './facture/facture.component';
import { AccueilComponent } from './accueil/accueil.component';
import { InscrireComponent } from './inscrire/inscrire.component';
import { CompleteProfileComponent } from './complete-profile/complete-profile.component';
import { ConnecterComponent } from './connecter/connecter.component';
import { EmployerComponent } from './employer/employer.component';
import { CreateComponent } from './create/create.component';
import { EditComponent } from './edit/edit.component';
import { DepartementComponent } from './departement/departement.component';


@NgModule({
  declarations: [
    AppComponent,
    EntrepreneurComponent,
    PaymentComponent,
    FactureComponent,
    AccueilComponent,
    InscrireComponent,
    CompleteProfileComponent,
    ConnecterComponent,
    EmployerComponent,
    CreateComponent,
    EditComponent,
    DepartementComponent
  ],
  imports: [
    BrowserModule,
  
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
