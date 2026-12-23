import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  private formBuilder=inject(FormBuilder).nonNullable;
  form=this.formBuilder.group({
    fullName:['',Validators.required],
    email:['',[Validators.required,Validators.email]],
    phone:['',Validators.required],
    message:['']
    
  })

  get fullName(){
    return this.form.get("fullName")
  }
  get email(){
    return this.form.get("email")
  }
  get phone(){
    return this.form.get("phone")
  }
  get message(){
    return this.form.get("message")
  }

  onSubmit(){
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.value)
  }
}
