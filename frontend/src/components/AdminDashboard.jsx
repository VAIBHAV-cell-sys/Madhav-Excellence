import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Loader2, RefreshCw, Phone, Mail, Calendar, User, BookOpen, GraduationCap } from 'lucide-react';
import axios from 'axios';
import { useToast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const { toast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchBookings = async (showRefreshToast = false) => {
    try {
      if (showRefreshToast) setIsRefreshing(true);
      
      const response = await axios.get(`${API}/demo-bookings`);
      
      if (response.data.success) {
        setBookings(response.data.bookings);
        
        if (showRefreshToast) {
          toast({
            title: "Refreshed Successfully",
            description: `Found ${response.data.count} demo booking(s)`,
            duration: 3000,
          });
        }
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast({
        title: "Error Loading Bookings",
        description: error.response?.data?.detail || "Failed to fetch demo bookings",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'contacted':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'scheduled':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#1e3a8a] animate-spin mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading demo bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-[#1e3a8a] mb-2">
                📚 Demo Bookings Dashboard
              </h1>
              <p className="text-gray-600">
                Manage and track all demo class booking requests
              </p>
            </div>
            <Button
              onClick={() => fetchBookings(true)}
              disabled={isRefreshing}
              className="bg-[#1e3a8a] hover:bg-[#2563eb] text-white"
            >
              {isRefreshing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Refreshing...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </>
              )}
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="border-l-4 border-l-[#f97316]">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-[#1e3a8a]">{bookings.length}</div>
                <div className="text-sm text-gray-600 mt-1">Total Bookings</div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-yellow-500">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-[#1e3a8a]">
                  {bookings.filter(b => b.status === 'pending').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Pending</div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-[#1e3a8a]">
                  {bookings.filter(b => b.status === 'contacted').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Contacted</div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-[#1e3a8a]">
                  {bookings.filter(b => b.status === 'scheduled').length}
                </div>
                <div className="text-sm text-gray-600 mt-1">Scheduled</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bookings Table */}
        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-[#1e3a8a] to-[#2563eb] text-white">
            <CardTitle className="text-2xl">All Demo Bookings</CardTitle>
            <CardDescription className="text-blue-100">
              Click on any booking to view full details or contact the parent
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {bookings.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-500 mb-2">No demo bookings yet</p>
                <p className="text-gray-400">
                  New bookings will appear here automatically
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-bold">Booking ID</TableHead>
                      <TableHead className="font-bold">Student Info</TableHead>
                      <TableHead className="font-bold">Parent Contact</TableHead>
                      <TableHead className="font-bold">Course Details</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Booking Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id} className="hover:bg-blue-50 transition-colors">
                        <TableCell className="font-mono text-xs">
                          {booking.id.substring(0, 8)}...
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <User className="w-4 h-4 text-[#1e3a8a]" />
                              <span className="font-semibold">{booking.studentName}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <GraduationCap className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-600">{booking.grade}</span>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-2">
                            <div className="font-semibold text-[#1e3a8a]">
                              {booking.parentName}
                            </div>
                            <div className="flex items-center space-x-2">
                              <Phone className="w-4 h-4 text-gray-500" />
                              <a
                                href={`tel:${booking.phone}`}
                                className="text-sm text-[#f97316] hover:underline"
                              >
                                {booking.phone}
                              </a>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Mail className="w-4 h-4 text-gray-500" />
                              <a
                                href={`mailto:${booking.email}`}
                                className="text-sm text-[#f97316] hover:underline"
                              >
                                {booking.email}
                              </a>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-1">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              {booking.curriculum}
                            </Badge>
                            <div className="text-sm text-gray-700 font-medium">
                              {booking.subject}
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <Badge className={`${getStatusColor(booking.status)} border`}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(booking.createdAt)}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="mt-6 border-l-4 border-l-[#f97316]">
          <CardContent className="pt-6">
            <h3 className="font-bold text-[#1e3a8a] mb-2">📧 Email Notifications Setup</h3>
            <p className="text-sm text-gray-600 mb-2">
              To receive email notifications for new bookings at <strong>geeksokgeeks@gmail.com</strong>, 
              you need to configure Gmail App Password.
            </p>
            <p className="text-sm text-gray-600">
              Follow the instructions in <code className="bg-gray-100 px-2 py-1 rounded">/app/GMAIL_SETUP_INSTRUCTIONS.md</code> 
              {' '}or <code className="bg-gray-100 px-2 py-1 rounded">/app/backend/GMAIL_SETUP_GUIDE.md</code>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
