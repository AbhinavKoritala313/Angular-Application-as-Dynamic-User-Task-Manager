import { Component, Input, Output,EventEmitter, signal, computed, input } from '@angular/core';

import {DUMMY_USERS} from '../dummy-users';

// type UserType = {
//   id: string;
//   name:string;
//   avatar:string;
// }

interface UserType{
  id:string;
  name:string;
  avatar:string;
}

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

// @Input({required:true}) avatar!:string;
// @Input({required:true}) name!:string;
// @Input({required:true}) id!:string;

@Input() selectedUser?: UserType;

@Output() select = new EventEmitter();


// selectedUser = signal(DUMMY_USERS[randomIndex]);

// imgPath = computed(()=> { return 'assets/users/' + this.avatar});

get imgPath(){
  return 'assets/users/' + this.selectedUser?.avatar;
}

// onSelectedUser(){
//   const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
//   this.selectedUser.set( DUMMY_USERS[randomIndex]);
// }


onSelectedUser(){
this.select.emit(this.selectedUser?.id);
}

}
