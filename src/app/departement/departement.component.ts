import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { BackService } from '../back.service';
import { EmployerComponent } from '../employer/employer.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-departement',
  templateUrl: './departement.component.html',
  styleUrls: ['./departement.component.css']
})
export class DepartementComponent implements OnInit {

  departement :any[] = [];
  employees: any[] = [];
  departementId : any ;
  constructor (private backService:BackService, private modalService: NgbModal,private router:Router) {}

  ngOnInit(): void {
      this.getMethode();
      this.getMethode1();
  }
  userForm : FormGroup = new FormGroup({
    id : new FormControl (),
    name : new FormControl(''),
    filiere : new FormControl('')
  })

  openModal(content:any,isEmpty:boolean) {
    //this.load=false;
    if(isEmpty){
      this.userForm.reset();
    }

    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title',centered: true }).result.then((res) => {
    }, (res) => {
      
    });
  }

getMethode(){
  this.backService.getDp().subscribe((data)=>{
    this.departement = data 
  })

}
  public getMethode1() {
    this.backService.getPosts().subscribe ((data)=>{
      console.log("DATA",data);
      this.employees = data ;
    });
  }
  


details(){
  this.backService.getDp().subscribe((data)=>{
    
  })
}

  onSavedepartement(){
    const data = this.userForm.value ;
    this.backService.postDp(data).subscribe((data:any)=>{
      alert("departement created");
      this.getMethode();
    });
  }

  edit(departement:any){
    this.userForm.patchValue({
      id : departement.id,
      name :departement.name,
      filiere : departement.filiere
    });
  }

  deleteDepartement(departementId:number){
    this.backService.deleteDepartement(departementId).subscribe(()=>{
      alert("departement deleted successfuly");
      this.getMethode();
    });
  }

  update(){
    const formData = {
      id : this.userForm.get("id")?.value,
      name : this.userForm.get("name")?.value,
      filiere : this.userForm.get("filiere")?.value
    }

    this.backService.updateDp(formData).subscribe({
      next:(data)=>{
        // this.router.navigate(['employee/']);
        alert ('Departement updated succssefly');
        this.getMethode();
        
      }
      
    });
  }

}
