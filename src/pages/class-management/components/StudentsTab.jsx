import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const StudentsTab = ({ students = [], onImportStudents, onAddStudent, onRemoveStudent, onUpdateStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState('all');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({
    matricule: '',
    name: '',
    email: '',
    group: ''
  });

  const mockStudents = [
    {
      id: '1',
      matricule: 'CS2024001',
      name: 'Alice Johnson',
      email: 'alice.johnson@university.edu',
      group: 'Group A',
      isLeader: true,
      enrolledDate: '2024-08-15',
      status: 'active'
    },
    {
      id: '2',
      matricule: 'CS2024002',
      name: 'Bob Smith',
      email: 'bob.smith@university.edu',
      group: 'Group A',
      isLeader: false,
      enrolledDate: '2024-08-15',
      status: 'active'
    },
    {
      id: '3',
      matricule: 'CS2024003',
      name: 'Carol Davis',
      email: 'carol.davis@university.edu',
      group: 'Group B',
      isLeader: true,
      enrolledDate: '2024-08-16',
      status: 'active'
    },
    {
      id: '4',
      matricule: 'CS2024004',
      name: 'David Wilson',
      email: 'david.wilson@university.edu',
      group: 'Group B',
      isLeader: false,
      enrolledDate: '2024-08-16',
      status: 'active'
    },
    {
      id: '5',
      matricule: 'CS2024005',
      name: 'Eva Brown',
      email: 'eva.brown@university.edu',
      group: 'Group C',
      isLeader: true,
      enrolledDate: '2024-08-17',
      status: 'active'
    },
    {
      id: '6',
      matricule: 'CS2024006',
      name: 'Frank Miller',
      email: 'frank.miller@university.edu',
      group: 'Group C',
      isLeader: false,
      enrolledDate: '2024-08-17',
      status: 'inactive'
    }
  ];

  const displayStudents = students?.length > 0 ? students : mockStudents;

  const groupOptions = [
    { value: 'all', label: 'All Groups' },
    { value: 'Group A', label: 'Group A' },
    { value: 'Group B', label: 'Group B' },
    { value: 'Group C', label: 'Group C' },
    { value: 'unassigned', label: 'Unassigned' }
  ];

  const filteredStudents = displayStudents?.filter(student => {
    const matchesSearch = student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         student?.matricule?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         student?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesGroup = filterGroup === 'all' || 
                        (filterGroup === 'unassigned' && !student?.group) ||
                        student?.group === filterGroup;
    
    return matchesSearch && matchesGroup;
  });

  const handleSelectAll = (e) => {
    if (e?.target?.checked) {
      setSelectedStudents(filteredStudents?.map(s => s?.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId) => {
    setSelectedStudents(prev => 
      prev?.includes(studentId) 
        ? prev?.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleImportFromSheets = async () => {
    setIsImporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      onImportStudents && onImportStudents();
    } catch (error) {
      console.error('Import failed:', error);
    } finally {
      setIsImporting(false);
    }
  };

  const handleAddStudent = () => {
    if (newStudent?.matricule && newStudent?.name && newStudent?.email) {
      const student = {
        id: Date.now()?.toString(),
        ...newStudent,
        isLeader: false,
        enrolledDate: new Date()?.toISOString()?.split('T')?.[0],
        status: 'active'
      };
      onAddStudent && onAddStudent(student);
      setNewStudent({ matricule: '', name: '', email: '', group: '' });
      setShowAddForm(false);
    }
  };

  const handleToggleLeader = (studentId) => {
    const student = displayStudents?.find(s => s?.id === studentId);
    if (student) {
      onUpdateStudent && onUpdateStudent(studentId, { isLeader: !student?.isLeader });
    }
  };

  const handleExportRoster = () => {
    const csvContent = [
      ['Matricule', 'Name', 'Email', 'Group', 'Leader', 'Status', 'Enrolled Date'],
      ...filteredStudents?.map(student => [
        student?.matricule,
        student?.name,
        student?.email,
        student?.group || 'Unassigned',
        student?.isLeader ? 'Yes' : 'No',
        student?.status,
        student?.enrolledDate
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'class-roster.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Student Roster</h3>
          <p className="text-sm text-muted-foreground">
            Manage enrolled students and group assignments
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportRoster}
          >
            <Icon name="Download" size={16} className="mr-2" />
            Export Roster
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAddForm(true)}
          >
            <Icon name="UserPlus" size={16} className="mr-2" />
            Add Student
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleImportFromSheets}
            loading={isImporting}
          >
            <Icon name="FileSpreadsheet" size={16} className="mr-2" />
            Import from Sheets
          </Button>
        </div>
      </div>
      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search students by name, matricule, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            options={groupOptions}
            value={filterGroup}
            onChange={setFilterGroup}
            placeholder="Filter by group"
          />
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedStudents?.length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {selectedStudents?.length} student{selectedStudents?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Icon name="Users" size={16} className="mr-2" />
                Assign to Group
              </Button>
              <Button variant="outline" size="sm">
                <Icon name="Mail" size={16} className="mr-2" />
                Send Message
              </Button>
              <Button variant="destructive" size="sm">
                <Icon name="Trash2" size={16} className="mr-2" />
                Remove Selected
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Add Student Form */}
      {showAddForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-foreground">Add New Student</h4>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowAddForm(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Matricule"
              value={newStudent?.matricule}
              onChange={(e) => setNewStudent(prev => ({ ...prev, matricule: e?.target?.value }))}
              placeholder="CS2024007"
              required
            />
            <Input
              label="Full Name"
              value={newStudent?.name}
              onChange={(e) => setNewStudent(prev => ({ ...prev, name: e?.target?.value }))}
              placeholder="Student Name"
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={newStudent?.email}
              onChange={(e) => setNewStudent(prev => ({ ...prev, email: e?.target?.value }))}
              placeholder="student@university.edu"
              required
            />
            <Select
              label="Group Assignment"
              options={groupOptions?.filter(g => g?.value !== 'all' && g?.value !== 'unassigned')}
              value={newStudent?.group}
              onChange={(value) => setNewStudent(prev => ({ ...prev, group: value }))}
              placeholder="Select group (optional)"
            />
          </div>
          <div className="flex items-center justify-end space-x-2 mt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleAddStudent}
            >
              Add Student
            </Button>
          </div>
        </div>
      )}
      {/* Students Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="w-12 p-4">
                  <input
                    type="checkbox"
                    checked={selectedStudents?.length === filteredStudents?.length && filteredStudents?.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                  />
                </th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Matricule</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Name</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Email</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Group</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Leader</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents?.map((student) => (
                <tr key={student?.id} className="border-b border-border hover:bg-muted/30 academic-transition">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedStudents?.includes(student?.id)}
                      onChange={() => handleSelectStudent(student?.id)}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                    />
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium text-foreground">{student?.matricule}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name="User" size={16} className="text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{student?.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground">{student?.email}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">
                      {student?.group || (
                        <span className="text-muted-foreground italic">Unassigned</span>
                      )}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleLeader(student?.id)}
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium academic-transition ${
                        student?.isLeader
                          ? 'bg-accent/10 text-accent border border-accent/20' :'bg-muted text-muted-foreground border border-border hover:bg-muted/80'
                      }`}
                    >
                      <Icon 
                        name={student?.isLeader ? "Crown" : "User"} 
                        size={12} 
                        className="mr-1" 
                      />
                      {student?.isLeader ? 'Leader' : 'Member'}
                    </button>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      student?.status === 'active' ?'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                    }`}>
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        student?.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                      }`} />
                      {student?.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="icon">
                        <Icon name="Edit" size={16} />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Icon name="MessageSquare" size={16} />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Icon name="Trash2" size={16} className="text-error" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Empty State */}
      {filteredStudents?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No students found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || filterGroup !== 'all' ?'Try adjusting your search or filter criteria' :'Get started by importing students or adding them individually'
            }
          </p>
          {!searchTerm && filterGroup === 'all' && (
            <Button variant="default" onClick={handleImportFromSheets}>
              <Icon name="FileSpreadsheet" size={16} className="mr-2" />
              Import Students
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentsTab;