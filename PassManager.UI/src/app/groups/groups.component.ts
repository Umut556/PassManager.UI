import { Component, OnInit } from '@angular/core';
import { GroupsService } from '../services/groups.service';
import { Group } from '../models/group';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; 
import { faLock, faEdit, faTrashAlt, faSave, faTimes, faPlus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, FontAwesomeModule], 
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.css'
})
export class GroupsComponent implements OnInit {
  groups: Group[] = [];
  allGroups: Group[] = []; 
  newGroupName = '';
  editingGroupId: number | null = null;
  editingGroupName = '';
  searchQuery: string = ''; 

  constructor(private groupsService: GroupsService) { }

  faLock = faLock;
  faEdit = faEdit;
  faTrashAlt = faTrashAlt;
  faSave = faSave;
  faTimes = faTimes;
  faPlus = faPlus;

  ngOnInit(): void {
    this.getGroups();
  }

  getGroups(): void {
    this.groupsService.getGroups().subscribe({
      next: (data) => {
        this.groups = data;
        this.allGroups = data; 
      },
      error: (err) => {
        console.error('Failed to get groups:', err);
      }
    });
  }

  filterGroups(): void {
    const query = this.searchQuery.toLowerCase();
    if (!query) {
      this.groups = this.allGroups;
    } else {
      this.groups = this.allGroups.filter(group => 
        group.groupName.toLowerCase().includes(query)
      );
    }
  }

  addGroup(): void {
    if (this.newGroupName.trim()) {
      this.groupsService.addGroup(this.newGroupName).subscribe({
        next: (newGroup) => {
          this.allGroups.push(newGroup);
          this.filterGroups(); 
          this.newGroupName = '';
        },
        error: (err) => {
          console.error('Failed to add group:', err);
        }
      });
    }
  }

  startEdit(group: Group): void {
    this.editingGroupId = group.id;
    this.editingGroupName = group.groupName;
  }

  updateGroup(group: Group): void {
    if (this.editingGroupName.trim()) {
      const updatedGroup = { ...group, groupName: this.editingGroupName };
      this.groupsService.updateGroup(updatedGroup).subscribe({
        next: () => {
          const index = this.allGroups.findIndex(g => g.id === group.id);
          if (index !== -1) {
            this.allGroups[index] = updatedGroup; 
          }
          this.filterGroups();
          this.cancelEdit();
        },
        error: (err) => {
          console.error('Failed to update group:', err);
        }
      });
    }
  }

  deleteGroup(groupId: number): void {
    this.groupsService.deleteGroup(groupId).subscribe({
      next: () => {
        this.allGroups = this.allGroups.filter(g => g.id !== groupId); 
        this.filterGroups(); 
      },
      error: (err) => {
        console.error('Failed to delete group:', err);
      }
    });
  }

  cancelEdit(): void {
    this.editingGroupId = null;
    this.editingGroupName = '';
  }
}