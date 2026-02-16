import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';
import { User } from './user/user';
import {DUMMY_USERS} from './dummy-users';
import { Task } from './task/task';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, User, Task],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  users = DUMMY_USERS;
  selectedUserId?: string;
  protected readonly title = signal('Angular-Project-Practice');

  get selectedUser(){
    return this.users.find((user)=> user.id === this.selectedUserId);
  }

  onSelectedUser(id:string){
    console.log("Selected ID: " + id);
    this.selectedUserId = id;
  }
}
