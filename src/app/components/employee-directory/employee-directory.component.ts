import { Component, input, output, computed, signal } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { Employee, Department } from '../../models/types';
import { IconSearch, IconEdit, IconDelete } from '../../shared/icons.component';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [SlicePipe, IconSearch, IconEdit, IconDelete],
  templateUrl: './employee-directory.component.html',
  styleUrl: './employee-directory.component.css'
})
export class EmployeeDirectoryComponent {
  employees = input.required<Employee[]>();
  onEdit = output<Employee>();
  onDelete = output<string>();
  onViewDetail = output<Employee>();
  canModify = input<boolean>(false);

  searchTerm = signal('');
  deptFilter = signal<string>('All');

  filteredEmployees = computed(() => {
    const emps = this.employees();
    const search = this.searchTerm().toLowerCase();
    const dept = this.deptFilter();
    return emps.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(search) || emp.role.toLowerCase().includes(search);
      const matchesDept = dept === 'All' || emp.department === dept;
      return matchesSearch && matchesDept;
    });
  });

  get departments(): string[] {
    return Object.values(Department);
  }

  getManager(managerId: string | null): Employee | undefined {
    return this.employees().find(m => m.id === managerId);
  }

  viewDetail(emp: Employee, event?: Event) {
    event?.stopPropagation();
    this.onViewDetail.emit(emp);
  }

  edit(emp: Employee, event: Event) {
    event.stopPropagation();
    this.onEdit.emit(emp);
  }

  delete(id: string, event: Event) {
    event.stopPropagation();
    this.onDelete.emit(id);
  }
}
