import { Component, input, computed } from '@angular/core';
import { Employee, Department } from '../../models/types';

const PIE_COLORS = ['#3b82f6', '#fbbf24', '#22c55e', '#a855f7', '#6366f1', '#f43f5e'];

interface DeptData {
  name: string;
  count: number;
  members: Employee[];
  color: string;
}

@Component({
  selector: 'app-departments-view',
  standalone: true,
  templateUrl: './departments-view.component.html',
  styleUrl: './departments-view.component.css'
})
export class DepartmentsViewComponent {
  readonly Math = Math;
  employees = input.required<Employee[]>();

  departments = computed<DeptData[]>(() => {
    const emps = this.employees();
    return Object.values(Department).map((dept, index) => {
      const members = emps.filter(e => e.department === dept);
      return {
        name: dept,
        count: members.length,
        members,
        color: PIE_COLORS[index % PIE_COLORS.length]
      };
    });
  });
}
