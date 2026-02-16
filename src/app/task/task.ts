import {Component, Input} from '@angular/core';
import { Job } from './job/job';

@Component({
    selector: 'app-task',
    templateUrl: './task.html',
    styleUrl: './task.css',
    imports: [Job]
})

export class Task {
    @Input({required:true}) name?:string;
}