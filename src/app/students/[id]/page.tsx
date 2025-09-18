'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Mail,
  Phone,
  MessageSquare,
  Calendar,
  Edit,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Globe,
  GraduationCap,
} from 'lucide-react';
import {
  Student,
  Interaction,
  Communication,
  InternalNote,
  Task,
} from '../../../../shared/types';
import { apiClient } from '@/lib/api';
import {
  formatDate,
  formatDateTime,
  formatTimeAgo,
  getStatusColor,
  getProgressPercentage,
} from '@/lib/utils';
import { clsx } from 'clsx';

export default function StudentProfilePage() {
  const params = useParams();
  const studentId = params.id as string;

  const [student, setStudent] = useState<Student | null>(null);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [notes, setNotes] = useState<InternalNote[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'timeline' | 'communications' | 'notes' | 'tasks'>(
    'timeline'
  );

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!studentId) return;

      setLoading(true);
      try {
        const [studentRes, interactionsRes, communicationsRes, notesRes, tasksRes] =
          await Promise.all([
            apiClient.getStudent(studentId),
            apiClient.getStudentInteractions(studentId),
            apiClient.getStudentCommunications(studentId),
            apiClient.getStudentNotes(studentId),
            apiClient.getStudentTasks(studentId),
          ]);

        if (studentRes.success && studentRes.data) {
          setStudent(studentRes.data);
        }
        if (interactionsRes.success && interactionsRes.data) {
          setInteractions(interactionsRes.data);
        }
        if (communicationsRes.success && communicationsRes.data) {
          setCommunications(communicationsRes.data);
        }
        if (notesRes.success && notesRes.data) {
          setNotes(notesRes.data);
        }
        if (tasksRes.success && tasksRes.data) {
          setTasks(tasksRes.data);
        }
      } catch (error) {
        console.error('Failed to fetch student data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, [studentId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-500">Loading student profile...</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">Student not found</p>
        <Link href="/students" className="text-blue-600 hover:text-blue-800">
          Back to Students
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'timeline', name: 'Timeline', count: interactions.length },
    { id: 'communications', name: 'Communications', count: communications.length },
    { id: 'notes', name: 'Notes', count: notes.length },
    { id: 'tasks', name: 'Tasks', count: tasks.length },
  ];

  const progressPercentage = getProgressPercentage(student.applicationStatus);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          href="/students"
          className="flex items-center text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Students
        </Link>
      </div>

      {/* Student Info Card */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {student.firstName} {student.lastName}
                </h1>
                <p className="text-gray-600">{student.email}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center">
                    <GraduationCap className="w-4 h-4 mr-1" />
                    {student.grade}
                  </span>
                  <span className="flex items-center">
                    <Globe className="w-4 h-4 mr-1" />
                    {student.country}
                  </span>
                  {student.phone && (
                    <span className="flex items-center">
                      <Phone className="w-4 h-4 mr-1" />
                      {student.phone}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Call
              </button>
            </div>
          </div>

          {/* Status and Progress */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Application Status
              </label>
              <span
                className={clsx(
                  'inline-flex px-3 py-1 text-sm font-semibold rounded-full',
                  getStatusColor(student.applicationStatus)
                )}
              >
                {student.applicationStatus}
              </span>
              <div className="mt-2">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{progressPercentage}% Complete</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Active
              </label>
              <p className="text-sm text-gray-900">{formatTimeAgo(student.lastActive)}</p>
              <p className="text-xs text-gray-500">{formatDateTime(student.lastActive)}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Engagement Stats
              </label>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium">{student.metadata?.loginCount || 0}</span>
                  <span className="text-gray-500 ml-1">logins</span>
                </div>
                <div>
                  <span className="font-medium">{student.metadata?.aiQuestionsAsked || 0}</span>
                  <span className="text-gray-500 ml-1">questions</span>
                </div>
                <div>
                  <span className="font-medium">{student.metadata?.documentUploads || 0}</span>
                  <span className="text-gray-500 ml-1">uploads</span>
                </div>
                <div>
                  <span className="font-medium">{student.metadata?.profileCompleteness || 0}%</span>
                  <span className="text-gray-500 ml-1">profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={clsx(
                  'py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap',
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
              >
                {tab.name}
                <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Activity Timeline</h3>
              </div>
              {interactions.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No interactions recorded</p>
              ) : (
                <div className="flow-root">
                  <ul className="-mb-8">
                    {interactions.map((interaction, idx) => (
                      <li key={interaction.id}>
                        <div className="relative pb-8">
                          {idx !== interactions.length - 1 && (
                            <span
                              className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                              aria-hidden="true"
                            />
                          )}
                          <div className="relative flex space-x-3">
                            <div>
                              <span className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ring-8 ring-white">
                                <Clock className="w-4 h-4 text-blue-600" />
                              </span>
                            </div>
                            <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                              <div>
                                <p className="text-sm text-gray-900">{interaction.description}</p>
                                <p className="text-xs text-gray-500 capitalize">{interaction.type.replace('_', ' ')}</p>
                              </div>
                              <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                {formatTimeAgo(interaction.timestamp)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'communications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Communications</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Log Communication
                </button>
              </div>
              {communications.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No communications recorded</p>
              ) : (
                <div className="space-y-4">
                  {communications.map((comm) => (
                    <div key={comm.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          <span className={clsx(
                            'px-2 py-1 text-xs font-medium rounded-full',
                            comm.direction === 'outbound' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                          )}>
                            {comm.direction === 'outbound' ? 'Outbound' : 'Inbound'}
                          </span>
                          <span className="text-xs text-gray-500 capitalize">{comm.type.replace('_', ' ')}</span>
                        </div>
                        <span className="text-sm text-gray-500">{formatDateTime(comm.timestamp)}</span>
                      </div>
                      {comm.subject && (
                        <h4 className="font-medium text-gray-900 mt-2">{comm.subject}</h4>
                      )}
                      <p className="text-sm text-gray-700 mt-1">{comm.content}</p>
                      {comm.createdBy && (
                        <p className="text-xs text-gray-500 mt-2">By: {comm.createdBy}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Internal Notes</h3>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Note
                </button>
              </div>
              {notes.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No notes added</p>
              ) : (
                <div className="space-y-4">
                  {notes.map((note) => (
                    <div key={note.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {note.priority && (
                            <span className={clsx(
                              'px-2 py-1 text-xs font-medium rounded-full',
                              note.priority === 'high' ? 'bg-red-100 text-red-800' :
                              note.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            )}>
                              {note.priority} priority
                            </span>
                          )}
                          {note.tags && note.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{formatDateTime(note.createdAt)}</span>
                      </div>
                      <p className="text-sm text-gray-700 mt-2">{note.content}</p>
                      <p className="text-xs text-gray-500 mt-2">By: {note.createdBy}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Tasks</h3>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Task
                </button>
              </div>
              {tasks.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No tasks created</p>
              ) : (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {task.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : task.status === 'overdue' ? (
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-500" />
                          )}
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <span className={clsx(
                            'px-2 py-1 text-xs font-medium rounded-full',
                            task.status === 'completed' ? 'bg-green-100 text-green-800' :
                            task.status === 'overdue' ? 'bg-red-100 text-red-800' :
                            task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          )}>
                            {task.status.replace('_', ' ')}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {task.dueDate && `Due: ${formatDate(task.dueDate)}`}
                        </span>
                      </div>
                      {task.description && (
                        <p className="text-sm text-gray-700 mt-2">{task.description}</p>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500">Assigned to: {task.assignedTo}</span>
                        <span className="text-xs text-gray-500 capitalize">{task.type.replace('_', ' ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}