import { Component, input, output, computed } from '@angular/core';
import { Employee, HierarchyNode } from '../../models/types';
import { OrgChartNodeComponent } from './org-chart-node.component';

@Component({
  selector: 'app-org-chart',
  standalone: true,
  imports: [OrgChartNodeComponent],
  templateUrl: './org-chart.component.html',
  styleUrl: './org-chart.component.css'
})
export class OrgChartComponent {
  employees = input.required<Employee[]>();
  onViewDetail = output<Employee>();

  hierarchy = computed(() => {
    return this.buildHierarchy(this.employees(), null);
  });

  private buildHierarchy(employees: Employee[], parentId: string | null): HierarchyNode[] {
    return employees
      .filter(emp => emp.managerId === parentId)
      .map(emp => ({
        ...emp,
        subordinates: this.buildHierarchy(employees, emp.id)
      }));
  }

  viewDetail(emp: Employee) {
    this.onViewDetail.emit(emp);
  }
}
