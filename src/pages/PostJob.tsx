import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { EmployerSidebar } from '@/components/EmployerSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, X, DollarSign, Clock, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const PostJob = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [jobData, setJobData] = useState({
    title: '',
    description: '',
    location: '',
    type: '',
    budget: '',
    duration: '',
    skills: [] as string[],
    experience: '',
    category: ''
  });
  const [newSkill, setNewSkill] = useState('');

  const skillSuggestions = [
    'React', 'Node.js', 'Python', 'TypeScript', 'Vue.js', 'Angular', 
    'PHP', 'Java', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'
  ];

  const addSkill = (skill: string) => {
    if (skill && !jobData.skills.includes(skill)) {
      setJobData({
        ...jobData,
        skills: [...jobData.skills, skill]
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setJobData({
      ...jobData,
      skills: jobData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!jobData.title.trim() || !jobData.description.trim()) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    console.log('Posting job:', jobData);
    toast({
      title: "Job posted successfully!",
      description: "Your job posting is now live and visible to developers.",
    });
    navigate('/employer/dashboard');
  };

  return (
    <div className="flex min-h-screen w-full">
      <EmployerSidebar />
      <SidebarInset className="flex-1 w-full min-w-0">
        <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-white px-6 py-4">
          <SidebarTrigger />
          <h1 className="text-2xl font-semibold">Post a New Job</h1>
        </header>
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Job Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Job Title *
                        </label>
                        <Input
                          placeholder="e.g. Senior React Developer"
                          value={jobData.title}
                          onChange={(e) => setJobData({...jobData, title: e.target.value})}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Job Description *
                        </label>
                        <Textarea
                          placeholder="Describe the project, requirements, and what you're looking for..."
                          rows={6}
                          value={jobData.description}
                          onChange={(e) => setJobData({...jobData, description: e.target.value})}
                          required
                          maxLength={2000}
                        />
                        <div className="text-sm text-gray-500 mt-1 text-right">
                          {jobData.description.length}/2000 characters
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <MapPin className="inline h-4 w-4 mr-1" />
                            Location
                          </label>
                          <Input
                            placeholder="e.g. Remote, New York, NY"
                            value={jobData.location}
                            onChange={(e) => setJobData({...jobData, location: e.target.value})}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Category
                          </label>
                          <Select onValueChange={(value) => setJobData({...jobData, category: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="web-development">Web Development</SelectItem>
                              <SelectItem value="mobile-development">Mobile Development</SelectItem>
                              <SelectItem value="backend-development">Backend Development</SelectItem>
                              <SelectItem value="frontend-development">Frontend Development</SelectItem>
                              <SelectItem value="fullstack-development">Full Stack Development</SelectItem>
                              <SelectItem value="devops">DevOps</SelectItem>
                              <SelectItem value="ui-ux">UI/UX Design</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <DollarSign className="inline h-4 w-4 mr-1" />
                            Budget Type
                          </label>
                          <Select onValueChange={(value) => setJobData({...jobData, type: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Fixed Price">Fixed Price</SelectItem>
                              <SelectItem value="Hourly">Hourly Rate</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Budget Amount
                          </label>
                          <Input
                            placeholder="e.g. 5000 or 75"
                            value={jobData.budget}
                            onChange={(e) => setJobData({...jobData, budget: e.target.value})}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Clock className="inline h-4 w-4 mr-1" />
                            Duration
                          </label>
                          <Select onValueChange={(value) => setJobData({...jobData, duration: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select duration" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Less than 1 month">Less than 1 month</SelectItem>
                              <SelectItem value="1-2 months">1-2 months</SelectItem>
                              <SelectItem value="2-3 months">2-3 months</SelectItem>
                              <SelectItem value="3-6 months">3-6 months</SelectItem>
                              <SelectItem value="6+ months">6+ months</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Experience Level
                        </label>
                        <Select onValueChange={(value) => setJobData({...jobData, experience: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Entry Level">Entry Level (0-2 years)</SelectItem>
                            <SelectItem value="Intermediate">Intermediate (2-5 years)</SelectItem>
                            <SelectItem value="Expert">Expert (5+ years)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Skills Section */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Required Skills
                      </label>
                      <div className="flex gap-2 mb-3">
                        <Input
                          placeholder="Add a skill..."
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill(newSkill))}
                        />
                        <Button
                          type="button"
                          onClick={() => addSkill(newSkill)}
                          className="gap-1"
                        >
                          <Plus className="h-4 w-4" />
                          Add
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {jobData.skills.map(skill => (
                          <Badge key={skill} variant="secondary" className="gap-1">
                            {skill}
                            <X
                              className="h-3 w-3 cursor-pointer"
                              onClick={() => removeSkill(skill)}
                            />
                          </Badge>
                        ))}
                      </div>

                      <div className="text-sm text-gray-600 mb-2">Suggested skills:</div>
                      <div className="flex flex-wrap gap-2">
                        {skillSuggestions
                          .filter(skill => !jobData.skills.includes(skill))
                          .map(skill => (
                            <Button
                              key={skill}
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => addSkill(skill)}
                            >
                              {skill}
                            </Button>
                          ))}
                      </div>
                    </div>

                    {/* Submit Buttons */}
                    <div className="flex gap-4 pt-6">
                      <Button type="submit" className="flex-1">
                        Post Job
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate('/employer/dashboard')}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
};

export default PostJob;