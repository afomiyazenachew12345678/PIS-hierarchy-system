import { Component, OnInit, signal, computed } from '@angular/core';
import { Employee, ViewType, User, UserRole } from './models/types';
import { INITIAL_EMPLOYEES } from './constants';
import { IconAdd } from './shared/icons.component';
import { LoginComponent } from './components/login/login.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeDirectoryComponent } from './components/employee-directory/employee-directory.component';
import { OrgChartComponent } from './components/org-chart/org-chart.component';
import { DepartmentsViewComponent } from './components/departments-view/departments-view.component';
import { EmployeeModalComponent } from './components/employee-modal/employee-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    IconAdd,
    LoginComponent,
    SidebarComponent,
    DashboardComponent,
    EmployeeDirectoryComponent,
    OrgChartComponent,
    DepartmentsViewComponent,
    EmployeeModalComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  user = signal<User | null>(null);
  employees = signal<Employee[]>(INITIAL_EMPLOYEES);
  activeView = signal<ViewType>(ViewType.DASHBOARD);
  isModalOpen = signal(false);
  editingEmployee = signal<Employee | undefined>(undefined);
  selectedEmployee = signal<Employee | null>(null);

  isAdmin = computed(() => this.user()?.role === UserRole.ADMIN);

  ngOnInit() {
    const savedUser = localStorage.getItem('pis_user');
    if (savedUser) {
      try {
        this.user.set(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('pis_user');
      }
    }
  }

  handleLogin(newUser: User) {
    this.user.set(newUser);
    localStorage.setItem('pis_user', JSON.stringify(newUser));
  }

  handleLogout() {
    this.user.set(null);
    localStorage.removeItem('pis_user');
  }

  handleAddEmployee(newEmployee: Employee) {
    if (this.user()?.role !== UserRole.ADMIN) return;
    const editing = this.editingEmployee();
    if (editing) {
      this.employees.update(prev => prev.map(e => e.id === editing.id ? newEmployee : e));
    } else {
      this.employees.update(prev => [...prev, newEmployee]);
    }
    this.isModalOpen.set(false);
    this.editingEmployee.set(undefined);
  }

  handleEdit(employee: Employee) {
    if (this.user()?.role !== UserRole.ADMIN) return;
    this.editingEmployee.set(employee);
    this.isModalOpen.set(true);
  }

  handleDelete(id: string) {
    if (this.user()?.role !== UserRole.ADMIN) {
      alert('Access Denied: Administrative clearance required for record purging.');
      return;
    }

    const emps = this.employees();
    const hasSubordinates = emps.some(e => e.managerId === id);
    if (hasSubordinates) {
      const managerName = emps.find(e => e.id === id)?.name ?? 'This person';
      alert(`Structural Integrity Alert: Cannot remove ${managerName} because they have active subordinates. Reassign the team first.`);
      return;
    }

    if (window.confirm('CRITICAL: Confirm permanent removal of this personnel record? This action cannot be undone.')) {
      this.employees.update(prev => prev.filter(e => e.id !== id));
      if (this.selectedEmployee()?.id === id) {
        this.selectedEmployee.set(null);
      }
    }
  }

  openAddModal() {
    this.editingEmployee.set(undefined);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.editingEmployee.set(undefined);
  }

  setActiveView(view: ViewType) {
    this.activeView.set(view);
  }

  setSelectedEmployee(emp: Employee | null) {
    this.selectedEmployee.set(emp);
  }

  get viewTitle(): string {
    return this.activeView().replace('_', ' ');
  }
}
