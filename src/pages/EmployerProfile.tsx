import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { EmployerSidebar } from '@/components/EmployerSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit, MapPin, Users, Calendar, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const EmployerProfile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    companyName: 'TechStart Inc.',
    industry: 'Software Development',
    location: 'San Francisco, CA',
    website: 'https://techstart.com',
    email: 'hiring@techstart.com',
    phone: '+1 (555) 987-6543',
    founded: '2018',
    employees: '50-100',
    description: 'We are a fast-growing tech startup focused on building innovative web applications. Our team is passionate about creating solutions that make a real impact.',
    benefits: [
      'Competitive salary',
      'Health insurance',
      'Remote work options',
      'Professional development',
      'Flexible hours'
    ],
    projects: [
      {
        title: 'E-commerce Platform Redesign',
        budget: '$15,000',
        duration: '3 months',
        status: 'In Progress',
        developer: 'Sarah Johnson'
      },
      {
        title: 'Mobile App Development',
        budget: '$25,000',
        duration: '4 months',
        status: 'Completed',
        developer: 'Michael Chen'
      }
    ]
  });

  const handleSave = () => {
    console.log('Saving company profile:', profile);
    setIsEditing(false);
    toast({
      title: "Profile updated!",
      description: "Your company profile has been successfully updated.",
    });
  };

  return (
    <div className="flex min-h-screen w-full">
      <EmployerSidebar />
      <SidebarInset className="flex-1 w-full min-w-0">
        <header className="flex items-center justify-between sticky top-0 z-10 gap-4 border-b bg-white px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-semibold">Company Profile</h1>
          </div>
          <Button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="gap-2"
          >
            <Edit className="h-4 w-4" />
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </Button>
        </header>
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-6">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150" />
                      <AvatarFallback>TS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      {isEditing ? (
                        <div className="space-y-3">
                          <Input
                            value={profile.companyName}
                            onChange={(e) => setProfile({...profile, companyName: e.target.value})}
                            className="text-xl font-bold"
                          />
                          <Input
                            value={profile.industry}
                            onChange={(e) => setProfile({...profile, industry: e.target.value})}
                          />
                          <Input
                            value={profile.location}
                            onChange={(e) => setProfile({...profile, location: e.target.value})}
                          />
                        </div>
                      ) : (
                        <>
                          <CardTitle className="text-2xl">{profile.companyName}</CardTitle>
                          <CardDescription className="text-lg">{profile.industry}</CardDescription>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{profile.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{profile.employees} employees</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>Founded {profile.founded}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Email</label>
                      {isEditing ? (
                        <Input
                          value={profile.email}
                          onChange={(e) => setProfile({...profile, email: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className="mt-1">{profile.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Phone</label>
                      {isEditing ? (
                        <Input
                          value={profile.phone}
                          onChange={(e) => setProfile({...profile, phone: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className="mt-1">{profile.phone}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Website</label>
                      {isEditing ? (
                        <Input
                          value={profile.website}
                          onChange={(e) => setProfile({...profile, website: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <div className="mt-1 flex items-center gap-1">
                          <Globe className="h-4 w-4 text-gray-400" />
                          <a href={profile.website} className="text-blue-600 hover:underline">
                            {profile.website}
                          </a>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Company Size</label>
                      {isEditing ? (
                        <Input
                          value={profile.employees}
                          onChange={(e) => setProfile({...profile, employees: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className="mt-1">{profile.employees} employees</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Company Description</label>
                    {isEditing ? (
                      <Textarea
                        value={profile.description}
                        onChange={(e) => setProfile({...profile, description: e.target.value})}
                        className="mt-1"
                        rows={4}
                      />
                    ) : (
                      <p className="mt-1 text-gray-600">{profile.description}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Active Projects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Active Projects</CardTitle>
                  <CardDescription>Projects you're currently managing</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {profile.projects.map((project, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold">{project.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            project.status === 'Completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Budget:</span> {project.budget}
                          </div>
                          <div>
                            <span className="font-medium">Duration:</span> {project.duration}
                          </div>
                          <div>
                            <span className="font-medium">Developer:</span> {project.developer}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Company Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Company Benefits</CardTitle>
                  <CardDescription>What we offer to our team members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-3">
                    {profile.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
};

export default EmployerProfile;