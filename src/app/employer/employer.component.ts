import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BackService } from '../back.service';
import {  FormControl,FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employer',
  templateUrl: './employer.component.html',
  styleUrls: ['./employer.component.css']
})
export class EmployerComponent implements OnInit {

  employeeId!: any ; 
  departement : any[]=[];
  medcine :any []=[];
  // employeeData: any = {};
  employees: any[] = [];

  //public getJasonValue : any;
  private apiUrl = 'http://localhost:3000/employees';
  constructor(private route: ActivatedRoute,private backService:BackService,private modalService: NgbModal) {
   // this.employeeId = undefined;
   }

  ngOnInit() : void {
    this.employeeId = this.route.snapshot.paramMap.get('id');
    // this.backService.getMethode(this.employeeId)?.subscribe(data => this.employeeData = data);
    this.getMethode();
    this.getMethode1();
    this.getMedcine();
    
    }


  edit (employee:any){
  
      this.userForm.patchValue({
        id: employee.id,
        name: employee.name,
        position:employee.position
      });
   
  }
  // public getMethode() {
  //   this.backService.getPosts().subscribe ((data)=>{
  //     console.log("DATA",data);
  //     this.employees = data ;
  //   });
  // }

  // public postMethode() {
  //   var data = {
  //     id : 5,
  //     name:"TEST POST",
  //     position:"Test position"
  //   }
  //   console.log("DATA",data);
  //   this.backService.postPosts(data).subscribe ((data)=>{
  //     this.getMethode();
  //   });
  // }
  openModal(content:any,isUpdate : boolean) {
    //this.load=false;
    if(isUpdate){
      this.userForm.reset();
    }
    
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title',centered: true }).result.then((res) => {
    }, (res) => {
      
    });
  }



  userForm : FormGroup = new FormGroup({
    id: new FormControl(),
    name: new FormControl(''),
    position: new FormControl('')
  })

  // getDep(departementId:number){
  //   this.backService.getDep(departementId).subscribe((data)=>{

  //   })
  // }
 
  public getMethode() {
    this.backService.getPosts().subscribe ((data)=>{
      console.log("DATA",data);
      this.employees = data ;
    });
  }
  public getMethode1() {
    this.backService.getDp().subscribe ((data)=>{
      console.log("DATA",data);
      this.departement = data ;
    });
  }

  public getMedcine(){
    this.backService.getMedcine().subscribe((data)=>{
      this.medcine = data;
    })
  }

  // updateEmployee() {
  //   this.backService.updateEmployee(this.employeeId, this.employeeData).subscribe(
  //     () => {
  //       console.log(`Employee with ID ${this.employeeId} updated successfully.`);
  //     },
  //     (error) => {
  //       console.error('Error updating employee:', error);
  //     }
  //   );
  // }

  update (){
    const formData  = {
       id : this.userForm.get("id")?.value,
       name : this.userForm.get("name")?.value,
       position :this.userForm.get("position")?.value
   
     }
     console.log("FormData",formData)
     this.backService.update(formData).subscribe({
       next:(data)=>{
         alert ('update succesfuly');
         this.getMethode();
       }
     })

     
   }

  
  deleteEmployee(employeeId: number) {
    this.backService.deleteEmployee(employeeId).subscribe(
      () => {
        alert(`Employee with ID ${employeeId} deleted successfully.`);
        this.getMethode()
      },
      (error) => {
        console.error('Error deleting employee:', error); 
      }
    );
  }


  onSaveEmploye (){
    const data = this.userForm.value ;

    this.backService.postPosts(data).subscribe ((data:any)=>{
      alert("Employee created");
      this.getMethode();
      
    });
  }

}
