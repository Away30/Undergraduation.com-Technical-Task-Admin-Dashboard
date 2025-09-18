import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { Student, StudentFilter, ApiResponse, PaginatedResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/students - Get all students with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      search,
      applicationStatus,
      country,
      grade,
      lastActiveDays,
      page = 1,
      limit = 20,
      sortBy = 'lastActive',
      sortOrder = 'desc'
    } = req.query;

    let students = await dbService.getAllStudents();

    // Apply filters
    if (search) {
      const searchTerm = (search as string).toLowerCase();
      students = students.filter(student =>
        student.firstName.toLowerCase().includes(searchTerm) ||
        student.lastName.toLowerCase().includes(searchTerm) ||
        student.email.toLowerCase().includes(searchTerm)
      );
    }

    if (applicationStatus) {
      const statuses = Array.isArray(applicationStatus) ? applicationStatus : [applicationStatus];
      students = students.filter(student => statuses.includes(student.applicationStatus));
    }

    if (country) {
      const countries = Array.isArray(country) ? country : [country];
      students = students.filter(student => countries.includes(student.country));
    }

    if (grade) {
      const grades = Array.isArray(grade) ? grade : [grade];
      students = students.filter(student => grades.includes(student.grade));
    }

    if (lastActiveDays) {
      const cutoffDate = new Date(Date.now() - parseInt(lastActiveDays as string) * 24 * 60 * 60 * 1000);
      students = students.filter(student => new Date(student.lastActive) >= cutoffDate);
    }

    // Apply sorting
    students.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Student];
      let bValue: any = b[sortBy as keyof Student];

      if (aValue instanceof Date) aValue = aValue.getTime();
      if (bValue instanceof Date) bValue = bValue.getTime();

      if (sortOrder === 'desc') {
        return bValue > aValue ? 1 : -1;
      } else {
        return aValue > bValue ? 1 : -1;
      }
    });

    // Apply pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedStudents = students.slice(startIndex, endIndex);

    const response: ApiResponse<PaginatedResponse<Student>> = {
      success: true,
      data: {
        data: paginatedStudents,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: students.length,
          totalPages: Math.ceil(students.length / limitNum),
          hasNext: endIndex < students.length,
          hasPrev: pageNum > 1
        }
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch students'
    });
  }
});

// GET /api/students/:id - Get single student
router.get('/:id', async (req, res) => {
  try {
    const student = await dbService.getStudent(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student not found'
      });
    }

    const response: ApiResponse<Student> = {
      success: true,
      data: student
    };

    return res.json(response);
  } catch (error) {
    console.error('Error fetching student:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch student'
    });
  }
});

// PUT /api/students/:id - Update student
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    await dbService.updateStudent(req.params.id, updates);

    const response: ApiResponse<void> = {
      success: true,
      message: 'Student updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update student'
    });
  }
});

// POST /api/students - Create new student
router.post('/', async (req, res) => {
  try {
    const student = req.body;
    const id = await dbService.createStudent(student);

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id },
      message: 'Student created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create student'
    });
  }
});

export default router;