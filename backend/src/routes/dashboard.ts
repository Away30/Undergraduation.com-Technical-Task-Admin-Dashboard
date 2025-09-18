import { Router } from 'express';
import { DatabaseService } from '../services/database';
import { DashboardStats, ApiResponse } from '../../../shared/types';

const router = Router();
const dbService = new DatabaseService();

// GET /api/dashboard/stats - Get dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const students = await dbService.getAllStudents();
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Calculate stats
    const totalStudents = students.length;
    const activeStudents = students.filter(s => new Date(s.lastActive) >= sevenDaysAgo).length;

    const byStatus = students.reduce((acc, student) => {
      acc[student.applicationStatus] = (acc[student.applicationStatus] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Mock recent interactions and tasks data
    const recentInteractions = Math.floor(Math.random() * 50) + 10;
    const pendingTasks = Math.floor(Math.random() * 20) + 5;
    const overdueTaske = Math.floor(Math.random() * 5);

    const stats: DashboardStats = {
      totalStudents,
      activeStudents,
      byStatus: byStatus as any,
      recentInteractions,
      pendingTasks,
      overdueTaske
    };

    const response: ApiResponse<DashboardStats> = {
      success: true,
      data: stats
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard stats'
    });
  }
});

export default router;