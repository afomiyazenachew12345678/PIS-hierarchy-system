import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ViewType, UserRole } from '../../models/types';
import { IconDashboard, IconDirectory, IconHierarchy, IconDepartments } from '../../shared/icons.component';

interface NavItem {
  id: ViewType;
  label: string;
  color: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgClass, IconDashboard, IconDirectory, IconHierarchy, IconDepartments],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  activeView = input.required<ViewType>();
  setActiveView = output<ViewType>();
  userRole = input<UserRole>();

  navItems: NavItem[] = [
    { id: ViewType.DASHBOARD, label: 'Intelligence', color: '#fbbf24' },
    { id: ViewType.DIRECTORY, label: 'Personnel', color: '#3b82f6' },
    { id: ViewType.DEPARTMENTS, label: 'Divisions', color: '#22c55e' },
    { id: ViewType.HIERARCHY, label: 'Architecture', color: '#a855f7' },
  ];

  get isAdmin(): boolean {
    return this.userRole() === UserRole.ADMIN;
  }

  selectView(view: ViewType) {
    this.setActiveView.emit(view);
  }
}
