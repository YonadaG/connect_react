import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { JobSeekerSidebar } from '@/components/JobSeekerSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, MapPin, DollarSign, Clock, Star, MessageSquare, Eye, Filter, TrendingUp, Users, Briefcase, Calendar } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { jobs } from '@/data/jobs';
import { useToast } from '@/hooks/use-toast';

const JobSeekerDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const { toast } = useToast();

  const categories = ['All', 'Web Development', 'Mobile Development', 'Backend Development', 'Frontend Development', 'Full Stack Development', 'DevOps', 'UI/UX'];
  const locations = ['All', 'Remote', 'New York', 'San Francisco', 'Austin', 'London', 'Berlin'];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'All' || job.skills.some(skill => 
      selectedCategory.toLowerCase().includes(skill.toLowerCase())
    );
    const matchesLocation = selectedLocation === '' || selectedLocation === 'All' || 
                           job.location.toLowerCase().includes(selectedLocation.toLowerCase());
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleApply = (jobId: string, jobTitle: string) => {
    console.log('Applying for job:', jobId);
    toast({
      title: "Application submitted!",
      description: `Your application for "${jobTitle}" has been submitted successfully.`,
    });
  };

  const handleSaveJob = (jobId: string, jobTitle: string) => {
    console.log('Saving job:', jobId);
    toast({
      title: "Job saved!",
      description: `"${jobTitle}" has been added to your saved jobs.`,
    });
  };

  return (
    <div className="flex min-h-screen w-full">
      <JobSeekerSidebar />
      <SidebarInset className="flex-1 w-full min-w-0">
        <header className="flex items-center justify-between sticky top-0 z-10 gap-4 border-b bg-white px-8 py-6">
          <div className="flex items-center gap-6">
            <SidebarTrigger />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Your Next Opportunity</h1>
              <p className="text-gray-600 mt-1">Discover amazing projects and connect with top companies</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="lg">
              <MessageSquare className="h-5 w-5 mr-2" />
              Messages
            </Button>
            <Button size="lg">
              <Briefcase className="h-5 w-5 mr-2" />
              My Applications
            </Button>
          </div>
        </header>
        
        <main className="flex-1 overflow-auto p-8">
          {/* Stats Overview */}
          <div className="grid lg:grid-cols-4 gap-6 mb-12">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Jobs</p>
                    <p className="text-3xl font-bold text-gray-900">{jobs.length}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Briefcase className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Applications</p>
                    <p className="text-3xl font-bold text-gray-900">12</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Interviews</p>
                    <p className="text-3xl font-bold text-gray-900">3</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Calendar className="h-8 w-8 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Saved Jobs</p>
                    <p className="text-3xl font-bold text-gray-900">8</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <Star className="h-8 w-8 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            <div className="grid lg:grid-cols-4 gap-6 mb-6">
              <div className="lg:col-span-2 relative">
                <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search for jobs, companies, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-14 pl-12 text-lg"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="h-14 text-lg">
                  <Filter className="h-5 w-5 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="h-14 text-lg">
                  <MapPin className="h-5 w-5 mr-2" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex gap-3 flex-wrap">
              <Button
                variant={selectedCategory === '' && selectedLocation === '' ? 'default' : 'outline'}
                size="lg"
                onClick={() => { setSelectedCategory(''); setSelectedLocation(''); }}
              >
                All Jobs
              </Button>
              {categories.slice(1, 5).map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredJobs.length === 0 ? (
              <div className="lg:col-span-2 xl:col-span-3">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-16 text-center">
                    <div className="text-gray-500">
                      <Search className="h-16 w-16 mx-auto mb-6 text-gray-300" />
                      <h3 className="text-2xl font-semibold mb-4">No jobs found</h3>
                      <p className="text-lg mb-8">Try adjusting your search criteria or filters</p>
                      <Button size="lg" onClick={() => { setSearchTerm(''); setSelectedCategory(''); setSelectedLocation(''); }}>
                        Clear Filters
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="text-lg font-semibold">
                              {job.company.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-xl mb-1">{job.title}</CardTitle>
                            <CardDescription className="text-base">{job.company}</CardDescription>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSaveJob(job.id, job.title)}
                        >
                          <Star className="h-5 w-5" />
                        </Button>
                      </div>
                      <CardDescription className="text-base leading-relaxed">
                        {job.description.substring(0, 120)}...
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span className="text-sm">{job.type}: ${job.budget}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{job.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="h-4 w-4" />
                          <span className="text-sm">{job.proposals} proposals</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {job.skills.slice(0, 3).map(skill => (
                          <Badge key={skill} variant="secondary" className="text-sm">
                            {skill}
                          </Badge>
                        ))}
                        {job.skills.length > 3 && (
                          <Badge variant="outline" className="text-sm">
                            +{job.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <Link to={`/job/${job.id}`} className="flex-1">
                          <Button variant="outline" className="w-full h-12 text-base">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                        </Link>
                        <Button 
                          className="flex-1 h-12 text-base"
                          onClick={() => handleApply(job.id, job.title)}
                        >
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>

          {/* Load More */}
          {filteredJobs.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="px-8 py-6 text-lg">
                Load More Jobs
              </Button>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
};

export default JobSeekerDashboard;