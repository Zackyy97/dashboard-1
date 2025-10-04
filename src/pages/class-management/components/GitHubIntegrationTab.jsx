import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const GitHubIntegrationTab = ({ repositories = [], onAddRepository, onRemoveRepository }) => {
  const [showAddRepo, setShowAddRepo] = useState(false);
  const [newRepo, setNewRepo] = useState({
    url: '',
    name: '',
    description: '',
    branch: 'main',
    accessToken: ''
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  const mockRepositories = [
    {
      id: '1',
      name: 'web-development-project',
      url: 'https://github.com/university/web-development-project',
      description: 'Main project repository for web development assignments',
      branch: 'main',
      lastSync: '2024-09-01T10:30:00Z',
      status: 'active',
      contributors: 24,
      commits: 156,
      issues: 3
    },
    {
      id: '2',
      name: 'database-design-lab',
      url: 'https://github.com/university/database-design-lab',
      description: 'Laboratory exercises for database design course',
      branch: 'develop',
      lastSync: '2024-08-31T15:45:00Z',
      status: 'active',
      contributors: 18,
      commits: 89,
      issues: 1
    },
    {
      id: '3',
      name: 'algorithm-challenges',
      url: 'https://github.com/university/algorithm-challenges',
      description: 'Weekly algorithm challenges and solutions',
      branch: 'main',
      lastSync: '2024-08-30T09:15:00Z',
      status: 'inactive',
      contributors: 22,
      commits: 234,
      issues: 7
    }
  ];

  const displayRepositories = repositories?.length > 0 ? repositories : mockRepositories;

  const branchOptions = [
    { value: 'main', label: 'main' },
    { value: 'master', label: 'master' },
    { value: 'develop', label: 'develop' },
    { value: 'staging', label: 'staging' }
  ];

  const handleConnectGitHub = async () => {
    setIsConnecting(true);
    try {
      // Simulate GitHub OAuth connection
      await new Promise(resolve => setTimeout(resolve, 2000));
      setConnectionStatus('connected');
    } catch (error) {
      console.error('GitHub connection failed:', error);
      setConnectionStatus('error');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleAddRepository = async () => {
    if (newRepo?.url && newRepo?.name) {
      setIsConnecting(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const repository = {
          id: Date.now()?.toString(),
          ...newRepo,
          lastSync: new Date()?.toISOString(),
          status: 'active',
          contributors: 0,
          commits: 0,
          issues: 0
        };
        onAddRepository && onAddRepository(repository);
        setNewRepo({
          url: '',
          name: '',
          description: '',
          branch: 'main',
          accessToken: ''
        });
        setShowAddRepo(false);
      } catch (error) {
        console.error('Failed to add repository:', error);
      } finally {
        setIsConnecting(false);
      }
    }
  };

  const handleSyncRepository = async (repoId) => {
    // Simulate repository sync
    console.log(`Syncing repository ${repoId}`);
  };

  const handleRemoveRepository = (repoId) => {
    onRemoveRepository && onRemoveRepository(repoId);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">GitHub Integration</h3>
          <p className="text-sm text-muted-foreground">
            Connect repositories for code analysis and contribution tracking
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAddRepo(true)}
            disabled={connectionStatus !== 'connected'}
          >
            <Icon name="Plus" size={16} className="mr-2" />
            Add Repository
          </Button>
          {connectionStatus !== 'connected' && (
            <Button
              variant="default"
              size="sm"
              onClick={handleConnectGitHub}
              loading={isConnecting}
            >
              <Icon name="Github" size={16} className="mr-2" />
              Connect GitHub
            </Button>
          )}
        </div>
      </div>
      {/* Connection Status */}
      <div className={`p-4 rounded-lg border ${
        connectionStatus === 'connected' ?'bg-success/5 border-success/20' 
          : connectionStatus === 'error' ?'bg-error/5 border-error/20' :'bg-warning/5 border-warning/20'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${
            connectionStatus === 'connected' ?'bg-success' 
              : connectionStatus === 'error' ?'bg-error' :'bg-warning'
          }`} />
          <div>
            <p className="text-sm font-medium text-foreground">
              {connectionStatus === 'connected' ?'GitHub Connected' 
                : connectionStatus === 'error' ?'Connection Failed' :'GitHub Not Connected'
              }
            </p>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ?'You can now add repositories and track student contributions' 
                : connectionStatus === 'error' ?'Please check your credentials and try again' :'Connect your GitHub account to enable repository integration'
              }
            </p>
          </div>
        </div>
      </div>
      {/* Add Repository Form */}
      {showAddRepo && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-foreground">Add Repository</h4>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowAddRepo(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Repository URL"
                value={newRepo?.url}
                onChange={(e) => setNewRepo(prev => ({ ...prev, url: e?.target?.value }))}
                placeholder="https://github.com/username/repository"
                required
              />
              <Input
                label="Repository Name"
                value={newRepo?.name}
                onChange={(e) => setNewRepo(prev => ({ ...prev, name: e?.target?.value }))}
                placeholder="my-project"
                required
              />
            </div>
            
            <Input
              label="Description"
              value={newRepo?.description}
              onChange={(e) => setNewRepo(prev => ({ ...prev, description: e?.target?.value }))}
              placeholder="Brief description of the repository"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Default Branch"
                options={branchOptions}
                value={newRepo?.branch}
                onChange={(value) => setNewRepo(prev => ({ ...prev, branch: value }))}
                placeholder="Select branch"
              />
              <Input
                label="Access Token (Optional)"
                type="password"
                value={newRepo?.accessToken}
                onChange={(e) => setNewRepo(prev => ({ ...prev, accessToken: e?.target?.value }))}
                placeholder="GitHub personal access token"
                description="Required for private repositories"
              />
            </div>
            
            <div className="flex items-center justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddRepo(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleAddRepository}
                loading={isConnecting}
                disabled={!newRepo?.url || !newRepo?.name}
              >
                Add Repository
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Repositories List */}
      {displayRepositories?.length > 0 ? (
        <div className="space-y-4">
          {displayRepositories?.map((repo) => (
            <div key={repo?.id} className="bg-card border border-border rounded-lg p-6 academic-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Github" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground">{repo?.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{repo?.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <Icon name="GitBranch" size={12} className="mr-1" />
                        {repo?.branch}
                      </span>
                      <span className="flex items-center">
                        <Icon name="Clock" size={12} className="mr-1" />
                        Last sync: {formatDate(repo?.lastSync)}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        repo?.status === 'active' ?'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                      }`}>
                        <div className={`w-2 h-2 rounded-full mr-1 ${
                          repo?.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                        }`} />
                        {repo?.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSyncRepository(repo?.id)}
                  >
                    <Icon name="RefreshCw" size={16} className="mr-2" />
                    Sync
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Icon name="ExternalLink" size={16} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Icon name="Settings" size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleRemoveRepository(repo?.id)}
                  >
                    <Icon name="Trash2" size={16} className="text-error" />
                  </Button>
                </div>
              </div>

              {/* Repository Stats */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-semibold text-foreground">{repo?.contributors}</p>
                  <p className="text-sm text-muted-foreground">Contributors</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold text-primary">{repo?.commits}</p>
                  <p className="text-sm text-muted-foreground">Commits</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold text-warning">{repo?.issues}</p>
                  <p className="text-sm text-muted-foreground">Open Issues</p>
                </div>
              </div>

              {/* Repository URL */}
              <div className="mt-4 p-3 bg-background border border-border rounded-md">
                <div className="flex items-center justify-between">
                  <code className="text-sm text-foreground font-mono">{repo?.url}</code>
                  <Button variant="ghost" size="icon">
                    <Icon name="Copy" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        (<div className="text-center py-12">
          <Icon name="Github" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No repositories connected</h3>
          <p className="text-muted-foreground mb-4">
            {connectionStatus === 'connected' ?'Add your first repository to start tracking student contributions' :'Connect to GitHub first, then add repositories for your class'
            }
          </p>
          {connectionStatus === 'connected' ? (
            <Button variant="default" onClick={() => setShowAddRepo(true)}>
              <Icon name="Plus" size={16} className="mr-2" />
              Add Repository
            </Button>
          ) : (
            <Button variant="default" onClick={handleConnectGitHub} loading={isConnecting}>
              <Icon name="Github" size={16} className="mr-2" />
              Connect GitHub
            </Button>
          )}
        </div>)
      )}
      {/* Integration Features */}
      <div className="bg-muted/30 rounded-lg p-6">
        <h4 className="text-md font-medium text-foreground mb-4">Integration Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="GitCommit" size={16} className="text-primary" />
            </div>
            <div>
              <h5 className="text-sm font-medium text-foreground">Commit Analysis</h5>
              <p className="text-xs text-muted-foreground">
                Track individual student contributions and code quality
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={16} className="text-accent" />
            </div>
            <div>
              <h5 className="text-sm font-medium text-foreground">Activity Metrics</h5>
              <p className="text-xs text-muted-foreground">
                Generate reports on student coding activity and collaboration
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
            </div>
            <div>
              <h5 className="text-sm font-medium text-foreground">Issue Tracking</h5>
              <p className="text-xs text-muted-foreground">
                Monitor and help resolve coding issues and bugs
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircle" size={16} className="text-success" />
            </div>
            <div>
              <h5 className="text-sm font-medium text-foreground">Automated Grading</h5>
              <p className="text-xs text-muted-foreground">
                AI-powered code evaluation and feedback generation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GitHubIntegrationTab;