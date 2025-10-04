import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const GroupsTab = ({ groups = [], students = [], onUpdateGroups }) => {
  const [draggedStudent, setDraggedStudent] = useState(null);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [autoAssignMode, setAutoAssignMode] = useState(false);

  const mockGroups = [
    {
      id: 'group-a',
      name: 'Group A',
      description: 'Frontend Development Team',
      leader: 'CS2024001',
      members: ['CS2024001', 'CS2024002', 'CS2024007', 'CS2024008'],
      color: 'bg-blue-500',
      createdDate: '2024-08-15'
    },
    {
      id: 'group-b',
      name: 'Group B',
      description: 'Backend Development Team',
      leader: 'CS2024003',
      members: ['CS2024003', 'CS2024004', 'CS2024009'],
      color: 'bg-green-500',
      createdDate: '2024-08-16'
    },
    {
      id: 'group-c',
      name: 'Group C',
      description: 'Full Stack Development Team',
      leader: 'CS2024005',
      members: ['CS2024005', 'CS2024006', 'CS2024010', 'CS2024011', 'CS2024012'],
      color: 'bg-purple-500',
      createdDate: '2024-08-17'
    }
  ];

  const mockStudents = [
    { id: 'CS2024001', name: 'Alice Johnson', email: 'alice.johnson@university.edu' },
    { id: 'CS2024002', name: 'Bob Smith', email: 'bob.smith@university.edu' },
    { id: 'CS2024003', name: 'Carol Davis', email: 'carol.davis@university.edu' },
    { id: 'CS2024004', name: 'David Wilson', email: 'david.wilson@university.edu' },
    { id: 'CS2024005', name: 'Eva Brown', email: 'eva.brown@university.edu' },
    { id: 'CS2024006', name: 'Frank Miller', email: 'frank.miller@university.edu' },
    { id: 'CS2024007', name: 'Grace Lee', email: 'grace.lee@university.edu' },
    { id: 'CS2024008', name: 'Henry Taylor', email: 'henry.taylor@university.edu' },
    { id: 'CS2024009', name: 'Ivy Chen', email: 'ivy.chen@university.edu' },
    { id: 'CS2024010', name: 'Jack Anderson', email: 'jack.anderson@university.edu' },
    { id: 'CS2024011', name: 'Kate Williams', email: 'kate.williams@university.edu' },
    { id: 'CS2024012', name: 'Liam Garcia', email: 'liam.garcia@university.edu' },
    { id: 'CS2024013', name: 'Maya Patel', email: 'maya.patel@university.edu' },
    { id: 'CS2024014', name: 'Noah Rodriguez', email: 'noah.rodriguez@university.edu' }
  ];

  const displayGroups = groups?.length > 0 ? groups : mockGroups;
  const displayStudents = students?.length > 0 ? students : mockStudents;

  // Get unassigned students
  const assignedStudentIds = displayGroups?.flatMap(group => group?.members);
  const unassignedStudents = displayStudents?.filter(student => 
    !assignedStudentIds?.includes(student?.id)
  );

  const getStudentById = (id) => displayStudents?.find(s => s?.id === id);

  const handleDragStart = (e, student) => {
    setDraggedStudent(student);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetGroupId) => {
    e?.preventDefault();
    if (draggedStudent) {
      // Handle group assignment logic here
      console.log(`Moving ${draggedStudent?.name} to group ${targetGroupId}`);
      setDraggedStudent(null);
    }
  };

  const handleCreateGroup = () => {
    if (newGroupName?.trim()) {
      const newGroup = {
        id: `group-${Date.now()}`,
        name: newGroupName,
        description: '',
        leader: null,
        members: [],
        color: 'bg-gray-500',
        createdDate: new Date()?.toISOString()?.split('T')?.[0]
      };
      onUpdateGroups && onUpdateGroups([...displayGroups, newGroup]);
      setNewGroupName('');
      setShowCreateGroup(false);
    }
  };

  const handleAutoAssign = () => {
    setAutoAssignMode(true);
    // Simulate auto-assignment process
    setTimeout(() => {
      setAutoAssignMode(false);
    }, 2000);
  };

  const handleSetLeader = (groupId, studentId) => {
    const updatedGroups = displayGroups?.map(group => 
      group?.id === groupId ? { ...group, leader: studentId } : group
    );
    onUpdateGroups && onUpdateGroups(updatedGroups);
  };

  const groupSizeOptions = [
    { value: '3', label: '3 students per group' },
    { value: '4', label: '4 students per group' },
    { value: '5', label: '5 students per group' },
    { value: '6', label: '6 students per group' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Group Management</h3>
          <p className="text-sm text-muted-foreground">
            Organize students into groups and assign leaders
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleAutoAssign}
            loading={autoAssignMode}
          >
            <Icon name="Shuffle" size={16} className="mr-2" />
            Auto-assign
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => setShowCreateGroup(true)}
          >
            <Icon name="Plus" size={16} className="mr-2" />
            Create Group
          </Button>
        </div>
      </div>
      {/* Auto-assign Configuration */}
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <h4 className="text-sm font-medium text-foreground mb-1">Auto-assignment Settings</h4>
            <p className="text-xs text-muted-foreground">
              Configure how students should be automatically assigned to groups
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Select
              options={groupSizeOptions}
              value="4"
              onChange={() => {}}
              placeholder="Group size"
              className="w-48"
            />
            <Button variant="outline" size="sm">
              <Icon name="Settings" size={16} className="mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </div>
      {/* Create Group Form */}
      {showCreateGroup && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-foreground">Create New Group</h4>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowCreateGroup(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <Input
                label="Group Name"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e?.target?.value)}
                placeholder="Enter group name"
                required
              />
            </div>
            <Button
              variant="default"
              onClick={handleCreateGroup}
              disabled={!newGroupName?.trim()}
            >
              Create Group
            </Button>
          </div>
        </div>
      )}
      {/* Groups Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {displayGroups?.map((group) => (
          <div
            key={group?.id}
            className="bg-card border border-border rounded-lg p-6 academic-shadow"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, group?.id)}
          >
            {/* Group Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${group?.color}`} />
                <div>
                  <h4 className="text-md font-medium text-foreground">{group?.name}</h4>
                  <p className="text-xs text-muted-foreground">{group?.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button variant="ghost" size="icon">
                  <Icon name="Edit" size={16} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="MoreVertical" size={16} />
                </Button>
              </div>
            </div>

            {/* Group Stats */}
            <div className="flex items-center justify-between mb-4 p-3 bg-muted/30 rounded-lg">
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">{group?.members?.length}</p>
                <p className="text-xs text-muted-foreground">Members</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-accent">
                  {group?.leader ? '1' : '0'}
                </p>
                <p className="text-xs text-muted-foreground">Leader</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-primary">85%</p>
                <p className="text-xs text-muted-foreground">Avg Grade</p>
              </div>
            </div>

            {/* Group Members */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h5 className="text-sm font-medium text-foreground">Members</h5>
                <span className="text-xs text-muted-foreground">
                  {group?.members?.length}/6
                </span>
              </div>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {group?.members?.map((memberId) => {
                  const student = getStudentById(memberId);
                  if (!student) return null;
                  
                  const isLeader = group?.leader === memberId;
                  
                  return (
                    <div
                      key={memberId}
                      className={`flex items-center justify-between p-2 rounded-md border academic-transition ${
                        isLeader 
                          ? 'bg-accent/5 border-accent/20' :'bg-background border-border hover:bg-muted/50'
                      }`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, student)}
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon 
                            name={isLeader ? "Crown" : "User"} 
                            size={12} 
                            className={isLeader ? "text-accent" : "text-primary"} 
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{student?.name}</p>
                          <p className="text-xs text-muted-foreground">{student?.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        {!isLeader && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleSetLeader(group?.id, memberId)}
                            className="w-6 h-6"
                          >
                            <Icon name="Crown" size={12} />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-6 h-6"
                        >
                          <Icon name="GripVertical" size={12} />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Drop Zone */}
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                <Icon name="Plus" size={16} className="mx-auto text-muted-foreground mb-1" />
                <p className="text-xs text-muted-foreground">
                  Drop students here or click to add
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Unassigned Students */}
      {unassignedStudents?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-md font-medium text-foreground">Unassigned Students</h4>
              <p className="text-sm text-muted-foreground">
                {unassignedStudents?.length} students need group assignment
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Icon name="Users" size={16} className="mr-2" />
              Assign All
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {unassignedStudents?.map((student) => (
              <div
                key={student?.id}
                className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/30 academic-transition cursor-move"
                draggable
                onDragStart={(e) => handleDragStart(e, student)}
              >
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{student?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{student?.id}</p>
                </div>
                <Icon name="GripVertical" size={16} className="text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Empty State */}
      {displayGroups?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No groups created</h3>
          <p className="text-muted-foreground mb-4">
            Create your first group to start organizing students
          </p>
          <Button variant="default" onClick={() => setShowCreateGroup(true)}>
            <Icon name="Plus" size={16} className="mr-2" />
            Create First Group
          </Button>
        </div>
      )}
    </div>
  );
};

export default GroupsTab;