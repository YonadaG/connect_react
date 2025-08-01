import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { JobSeekerSidebar } from '@/components/JobSeekerSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Send, Search, Paperclip } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { EmployerSidebar } from '@/components/EmployerSidebar';

const Messages = () => {
  const { userType } = useUser();
  const [selectedChat, setSelectedChat] = useState('1');
  const [newMessage, setNewMessage] = useState('');

  const conversations = [
    {
      id: '1',
      name: 'TechStart Inc.',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
      lastMessage: 'Thanks for your proposal! When can you start?',
      time: '2 hours ago',
      unread: 2,
      type: 'employer'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      lastMessage: 'I have experience with React and Node.js...',
      time: '1 day ago',
      unread: 0,
      type: 'developer'
    },
    {
      id: '3',
      name: 'DataFlow Solutions',
      avatar: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150',
      lastMessage: 'Could you share some examples of your Python work?',
      time: '2 days ago',
      unread: 1,
      type: 'employer'
    }
  ];

  const messages = [
    {
      id: '1',
      sender: 'TechStart Inc.',
      content: 'Hi John! We reviewed your proposal for the React developer position.',
      time: '10:30 AM',
      isOwn: false
    },
    {
      id: '2',
      sender: 'You',
      content: 'Thank you for considering my proposal. I\'m very interested in this project.',
      time: '10:45 AM',
      isOwn: true
    },
    {
      id: '3',
      sender: 'TechStart Inc.',
      content: 'Great! Could you tell us more about your experience with TypeScript?',
      time: '11:00 AM',
      isOwn: false
    },
    {
      id: '4',
      sender: 'You',
      content: 'I have 3+ years of TypeScript experience. I\'ve used it in several large-scale applications including e-commerce platforms and SaaS products.',
      time: '11:15 AM',
      isOwn: true
    },
    {
      id: '5',
      sender: 'TechStart Inc.',
      content: 'Thanks for your proposal! When can you start?',
      time: '2:30 PM',
      isOwn: false
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const SidebarComponent = userType === 'jobseeker' ? JobSeekerSidebar : EmployerSidebar;

  return (
    <div className="flex min-h-screen w-full">
      <SidebarComponent />
      <SidebarInset className="flex-1 w-full min-w-0">
        <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-white px-6 py-4">
          <SidebarTrigger />
          <h1 className="text-2xl font-semibold">Messages</h1>
        </header>
        
        <main className="flex-1 overflow-hidden">
          <div className="flex h-full">
            {/* Conversations List */}
            <div className="w-80 border-r bg-gray-50">
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search conversations..." className="pl-10" />
                </div>
              </div>
              
              <div className="overflow-y-auto">
                {conversations.map((conversation, index) => (
                  <motion.div
                    key={conversation.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 border-b cursor-pointer hover:bg-white transition-colors ${
                      selectedChat === conversation.id ? 'bg-white border-l-4 border-l-blue-500' : ''
                    }`}
                    onClick={() => setSelectedChat(conversation.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={conversation.avatar} />
                        <AvatarFallback>{conversation.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium truncate">{conversation.name}</h3>
                          <span className="text-xs text-gray-500">{conversation.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      </div>
                      {conversation.unread > 0 && (
                        <Badge className="bg-blue-500 text-white text-xs">
                          {conversation.unread}
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b bg-white">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150" />
                    <AvatarFallback>T</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-semibold">TechStart Inc.</h2>
                    <p className="text-sm text-gray-500">Online now</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.isOwn 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.isOwn ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
};

export default Messages;