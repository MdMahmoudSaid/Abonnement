import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentComponent } from './payment/payment.component';
import { EntrepreneurComponent } from './entrepreneur/entrepreneur.component';
import { FactureComponent } from './facture/facture.component';
import { AccueilComponent } from './accueil/accueil.component';
import { EmployerComponent } from './employer/employer.component';
import { InscrireComponent } from './inscrire/inscrire.component';
import { CompleteProfileComponent } from './complete-profile/complete-profile.component';
import { ConnecterComponent } from './connecter/connecter.component';
import { EditComponent } from './edit/edit.component';
import { CreateComponent } from './create/create.component';
import { DepartementComponent } from './departement/departement.component';

const routes: Routes = [
  {path:'payment',component:PaymentComponent},
  {path:'payment/facture',component:FactureComponent},
  {path:'',component:AccueilComponent},
  //{path:'',component:EmployerComponent},
  {path:'Abonnement',component:EntrepreneurComponent},
  {path:'inscrire',component:InscrireComponent},
  {path:'inscrire/complete-profile',component:CompleteProfileComponent},
  {path:'connecter', component:ConnecterComponent},
  {path:'employer/:id/edit', component:EditComponent },
  {path:'employee/departement/employer', component:EmployerComponent },
  {path:'employee/departement', component:DepartementComponent }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
