import { Component, input, output } from '@angular/core';
import { HierarchyNode } from '../../models/types';

const COLORS = ['#fbbf24', '#3b82f6', '#a855f7', '#22c55e'];

@Component({
  selector: 'app-org-chart-node',
  standalone: true,
  imports: [],
  templateUrl: './org-chart-node.component.html',
  styleUrl: './org-chart-node.component.css'
})
export class OrgChartNodeComponent {
  node = input.required<HierarchyNode>();
  level = input.required<number>();

  viewDetail = output<HierarchyNode>();

  get color(): string {
    const level = this.level();
    return COLORS[level % COLORS.length];
  }

  onViewDetail() {
    this.viewDetail.emit(this.node());
  }

  handleChildViewDetail(emp: HierarchyNode) {
    this.viewDetail.emit(emp);
  }
}
