import { Component, input, output, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee, Department } from '../../models/types';

@Component({
  selector: 'app-employee-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-modal.component.html',
  styleUrl: './employee-modal.component.css'
})
export class EmployeeModalComponent {
  isOpen = input.required<boolean>();
  onClose = output<void>();
  onSubmit = output<Employee>();
  employees = input.required<Employee[]>();
  editingEmployee = input<Employee | undefined>();

  formData = signal<Partial<Employee>>({
    name: '',
    role: '',
    department: Department.ENGINEERING,
    managerId: '',
    email: '',
    joinDate: new Date().toISOString().split('T')[0],
  });

  constructor() {
    effect(() => {
      const editing = this.editingEmployee();
      if (editing) {
        this.formData.set({ ...editing });
      } else {
        this.formData.set({
          name: '',
          role: '',
          department: Department.ENGINEERING,
          managerId: '',
          email: '',
          joinDate: new Date().toISOString().split('T')[0],
        });
      }
    });
  }

  get departments(): Department[] {
    return Object.values(Department);
  }

  get filteredEmployees(): Employee[] {
    const editing = this.editingEmployee();
    return this.employees().filter(e => e.id !== editing?.id);
  }

  updateField<K extends keyof Employee>(field: K, value: Employee[K]) {
    this.formData.update(prev => ({ ...prev, [field]: value }));
  }

  handleSubmit(event: Event) {
    event.preventDefault();
    const fd = this.formData();
    const employee: Employee = {
      id: this.editingEmployee()?.id ?? Math.random().toString(36).substr(2, 9),
      name: fd.name!,
      role: fd.role!,
      department: fd.department!,
      managerId: fd.managerId || null,
      email: fd.email!,
      avatar: fd.avatar ?? `https://picsum.photos/seed/${fd.name}/400`,
      joinDate: fd.joinDate!,
      bio: fd.bio,
    };
    this.onSubmit.emit(employee);
  }

  close() {
    this.onClose.emit();
  }
}
