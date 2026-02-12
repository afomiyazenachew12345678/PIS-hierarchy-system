import { Component, input, output } from '@angular/core';
import { Employee, Department, ViewType } from '../../models/types';

interface DeptStat {
  name: string;
  value: number;
}

interface Metric {
  label: string;
  value: string | number;
  color: string;
  borderClass: string;
  id: ViewType | null;
}

interface PieSegment {
  name: string;
  path: string;
  fill: string;
}

const DASH_COLORS = {
  yellow: '#fbbf24',
  blue: '#3b82f6',
  green: '#22c55e',
  purple: '#a855f7'
};

const PIE_COLORS = ['#3b82f6', '#fbbf24', '#22c55e', '#a855f7', '#6366f1', '#f43f5e'];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  readonly ViewType = ViewType;
  employees = input.required<Employee[]>();
  onNavigate = output<ViewType>();
  isAdmin = input<boolean>(false);

  get deptStats(): DeptStat[] {
    const emps = this.employees();
    return Object.values(Department)
      .map(dept => ({
        name: dept,
        value: emps.filter(e => e.department === dept).length
      }))
      .filter(d => d.value > 0);
  }

  get deptLeads(): Employee[] {
    return this.employees().filter(e =>
      e.role.toLowerCase().includes('chief') ||
      e.role.toLowerCase().includes('vp') ||
      e.role.toLowerCase().includes('manager')
    );
  }

  get metrics(): Metric[] {
    const emps = this.employees();
    const deptCount = this.deptStats.length;
    return [
      { label: 'Total Personnel', value: emps.length, color: DASH_COLORS.yellow, borderClass: 'neon-border-yellow', id: ViewType.DIRECTORY },
      { label: 'Active Depts', value: deptCount, color: DASH_COLORS.blue, borderClass: 'neon-border-blue', id: ViewType.DEPARTMENTS },
      { label: 'Avg Longevity', value: '3.1y', color: DASH_COLORS.green, borderClass: 'neon-border-green', id: null },
      { label: 'Growth Rate', value: '+12%', color: DASH_COLORS.purple, borderClass: 'neon-border-purple', id: null },
    ];
  }

  get pieColors(): string[] {
    return PIE_COLORS;
  }

  getPieSegments(): PieSegment[] {
    const stats = this.deptStats;
    const total = stats.reduce((sum, d) => sum + d.value, 0);
    if (total === 0) return [];

    const cx = 130;
    const cy = 130;
    const outerR = 130;
    const innerR = 90;
    const paddingAngle = 4;

    let currentAngle = -90;
    const segments: PieSegment[] = [];

    for (let i = 0; i < stats.length; i++) {
      const pct = stats[i].value / total;
      const angle = pct * (360 - paddingAngle * stats.length);
      const startAngle = (currentAngle * Math.PI) / 180;
      const endAngle = ((currentAngle + angle) * Math.PI) / 180;

      const x1 = cx + outerR * Math.cos(startAngle);
      const y1 = cy + outerR * Math.sin(startAngle);
      const x2 = cx + outerR * Math.cos(endAngle);
      const y2 = cy + outerR * Math.sin(endAngle);
      const x3 = cx + innerR * Math.cos(endAngle);
      const y3 = cy + innerR * Math.sin(endAngle);
      const x4 = cx + innerR * Math.cos(startAngle);
      const y4 = cy + innerR * Math.sin(startAngle);

      const largeArc = angle > 180 ? 1 : 0;
      const path = `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;

      segments.push({
        name: stats[i].name,
        path,
        fill: PIE_COLORS[i % PIE_COLORS.length]
      });

      currentAngle += angle + paddingAngle;
    }

    return segments;
  }

  getTimestamp(): string {
    return new Date().toLocaleTimeString();
  }

  navigateTo(view: ViewType | null) {
    if (view) {
      this.onNavigate.emit(view);
    }
  }
}
