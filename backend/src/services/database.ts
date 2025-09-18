import { db } from '../config/firebase';
import {
  Student,
  Interaction,
  Communication,
  InternalNote,
  Task,
  ApplicationStatus
} from '../../../shared/types';

// 内存存储作为Firebase的后备方案
class InMemoryDatabase {
  private students: Map<string, Student> = new Map();
  private interactions: Map<string, Interaction> = new Map();
  private communications: Map<string, Communication> = new Map();
  private notes: Map<string, InternalNote> = new Map();
  private tasks: Map<string, Task> = new Map();

  // Students
  async createStudent(student: Omit<Student, 'id'>): Promise<string> {
    const id = `student_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.students.set(id, { id, ...student });
    return id;
  }

  async getStudent(id: string): Promise<Student | null> {
    return this.students.get(id) || null;
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async updateStudent(id: string, updates: Partial<Student>): Promise<void> {
    const student = this.students.get(id);
    if (student) {
      this.students.set(id, { ...student, ...updates, updatedAt: new Date() });
    }
  }

  // Interactions
  async addInteraction(interaction: Omit<Interaction, 'id'>): Promise<string> {
    const id = `interaction_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.interactions.set(id, { id, ...interaction });
    return id;
  }

  async getStudentInteractions(studentId: string): Promise<Interaction[]> {
    return Array.from(this.interactions.values())
      .filter(i => i.studentId === studentId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  // Communications
  async addCommunication(communication: Omit<Communication, 'id'>): Promise<string> {
    const id = `communication_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.communications.set(id, { id, ...communication });
    return id;
  }

  async getStudentCommunications(studentId: string): Promise<Communication[]> {
    return Array.from(this.communications.values())
      .filter(c => c.studentId === studentId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  // Notes
  async addNote(note: Omit<InternalNote, 'id'>): Promise<string> {
    const id = `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.notes.set(id, { id, ...note });
    return id;
  }

  async getStudentNotes(studentId: string): Promise<InternalNote[]> {
    return Array.from(this.notes.values())
      .filter(n => n.studentId === studentId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateNote(id: string, updates: Partial<InternalNote>): Promise<void> {
    const note = this.notes.get(id);
    if (note) {
      this.notes.set(id, { ...note, ...updates, updatedAt: new Date() });
    }
  }

  async deleteNote(id: string): Promise<void> {
    this.notes.delete(id);
  }

  // Tasks
  async createTask(task: Omit<Task, 'id'>): Promise<string> {
    const id = `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.tasks.set(id, { id, ...task });
    return id;
  }

  async getStudentTasks(studentId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(t => t.studentId === studentId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<void> {
    const task = this.tasks.get(id);
    if (task) {
      this.tasks.set(id, { ...task, ...updates });
    }
  }
}

const inMemoryDb = new InMemoryDatabase();

export class DatabaseService {
  // 检查是否使用Firebase
  private get isFirebaseAvailable(): boolean {
    return db !== null;
  }

  // Students collection
  async createStudent(student: Omit<Student, 'id'>): Promise<string> {
    if (this.isFirebaseAvailable && db) {
      try {
        const docRef = await db.collection('students').add(student);
        return docRef.id;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.createStudent(student);
      }
    }
    return await inMemoryDb.createStudent(student);
  }

  async getStudent(id: string): Promise<Student | null> {
    if (this.isFirebaseAvailable && db) {
      try {
        const doc = await db.collection('students').doc(id).get();
        if (!doc.exists) return null;
        return { id: doc.id, ...doc.data() } as Student;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getStudent(id);
      }
    }
    return await inMemoryDb.getStudent(id);
  }

  async getAllStudents(): Promise<Student[]> {
    if (this.isFirebaseAvailable && db) {
      try {
        const snapshot = await db.collection('students').get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getAllStudents();
      }
    }
    return await inMemoryDb.getAllStudents();
  }

  async updateStudent(id: string, updates: Partial<Student>): Promise<void> {
    if (this.isFirebaseAvailable && db) {
      try {
        await db.collection('students').doc(id).update({ ...updates, updatedAt: new Date() });
        return;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
      }
    }
    await inMemoryDb.updateStudent(id, updates);
  }

  // Interactions collection
  async addInteraction(interaction: Omit<Interaction, 'id'>): Promise<string> {
    if (this.isFirebaseAvailable && db) {
      try {
        const docRef = await db.collection('interactions').add(interaction);
        return docRef.id;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.addInteraction(interaction);
      }
    }
    return await inMemoryDb.addInteraction(interaction);
  }

  async getStudentInteractions(studentId: string): Promise<Interaction[]> {
    if (this.isFirebaseAvailable && db) {
      try {
        const snapshot = await db.collection('interactions')
          .where('studentId', '==', studentId)
          .orderBy('timestamp', 'desc')
          .get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Interaction));
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getStudentInteractions(studentId);
      }
    }
    return await inMemoryDb.getStudentInteractions(studentId);
  }

  // Communications collection
  async addCommunication(communication: Omit<Communication, 'id'>): Promise<string> {
    if (this.isFirebaseAvailable && db) {
      try {
        const docRef = await db.collection('communications').add(communication);
        return docRef.id;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.addCommunication(communication);
      }
    }
    return await inMemoryDb.addCommunication(communication);
  }

  async getStudentCommunications(studentId: string): Promise<Communication[]> {
    if (this.isFirebaseAvailable && db) {
      try {
        const snapshot = await db.collection('communications')
          .where('studentId', '==', studentId)
          .orderBy('timestamp', 'desc')
          .get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Communication));
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getStudentCommunications(studentId);
      }
    }
    return await inMemoryDb.getStudentCommunications(studentId);
  }

  // Internal Notes collection
  async addNote(note: Omit<InternalNote, 'id'>): Promise<string> {
    if (this.isFirebaseAvailable && db) {
      try {
        const docRef = await db.collection('internal_notes').add(note);
        return docRef.id;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.addNote(note);
      }
    }
    return await inMemoryDb.addNote(note);
  }

  async getStudentNotes(studentId: string): Promise<InternalNote[]> {
    if (this.isFirebaseAvailable && db) {
      try {
        const snapshot = await db.collection('internal_notes')
          .where('studentId', '==', studentId)
          .orderBy('createdAt', 'desc')
          .get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InternalNote));
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getStudentNotes(studentId);
      }
    }
    return await inMemoryDb.getStudentNotes(studentId);
  }

  async updateNote(id: string, updates: Partial<InternalNote>): Promise<void> {
    if (this.isFirebaseAvailable && db) {
      try {
        await db.collection('internal_notes').doc(id).update({ ...updates, updatedAt: new Date() });
        return;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
      }
    }
    await inMemoryDb.updateNote(id, updates);
  }

  async deleteNote(id: string): Promise<void> {
    if (this.isFirebaseAvailable && db) {
      try {
        await db.collection('internal_notes').doc(id).delete();
        return;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
      }
    }
    await inMemoryDb.deleteNote(id);
  }

  // Tasks collection
  async createTask(task: Omit<Task, 'id'>): Promise<string> {
    if (this.isFirebaseAvailable && db) {
      try {
        const docRef = await db.collection('tasks').add(task);
        return docRef.id;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.createTask(task);
      }
    }
    return await inMemoryDb.createTask(task);
  }

  async getStudentTasks(studentId: string): Promise<Task[]> {
    if (this.isFirebaseAvailable && db) {
      try {
        const snapshot = await db.collection('tasks')
          .where('studentId', '==', studentId)
          .orderBy('createdAt', 'desc')
          .get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
        return await inMemoryDb.getStudentTasks(studentId);
      }
    }
    return await inMemoryDb.getStudentTasks(studentId);
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<void> {
    if (this.isFirebaseAvailable && db) {
      try {
        await db.collection('tasks').doc(id).update(updates);
        return;
      } catch (error) {
        console.log('Firebase操作失败，回退到内存存储');
      }
    }
    await inMemoryDb.updateTask(id, updates);
  }
}