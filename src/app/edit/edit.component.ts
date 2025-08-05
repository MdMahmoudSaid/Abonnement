import { Component } from '@angular/core';
import {  FormControl,FormGroup } from '@angular/forms';
import { BackService } from '../back.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent {
  employeeId!: any ;
  employees : any []=[];
  // employeeData: any = {};

 

  constructor (private backService : BackService, private route:ActivatedRoute){}
  userForm : FormGroup = new FormGroup({
    id: new FormControl(),
    name: new FormControl(''),
    position: new FormControl('')
  })

  ngOnInit() : void {
    this.employeeId = this.route.snapshot.paramMap.get('id');
    // this.backService.getMethode(this.employeeId)?.subscribe(data => this.employeeData = data);
    this.getMethode();

    this.backService.getEmployee(this.employeeId).subscribe((data:any) => {
      console.log(data)
      this.userForm.patchValue({
        id: data.id,
        name: data.name,
        position:data.position
      });
    });
    
    }
  public getMethode() {
    this.backService.getPosts().subscribe ((data)=>{
      console.log("DATA",data);
      this.employees = data ;
    });
  }

  onSaveEmploye (){
    const data = this.userForm.value ;

    this.backService.postPosts(data).subscribe ((data:any)=>{
      alert("Employee created");
      this.getMethode();
      
    });
  }

  // updateEmployee(){
  //   // var inputData = {
  //   //   id: this.employees.id ,
  //   //   name : this.employees.name ,
  //   //   position :this.employees.position
  //   // }

  //   this.backService.updateEmployee(this.employeeId, this.employeeData).subscribe(
  //     () => {
        
  //       alert(`Employee with ID ${this.employeeId} updated successfully.`);
  //       this.getMethode()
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
        alert ('here');
      }
    })
  }

}
