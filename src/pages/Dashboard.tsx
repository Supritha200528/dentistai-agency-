import React from 'react';
import { motion } from 'motion/react';
import {
  Stethoscope,
  Calendar,
  TrendingUp,
  CheckCircle2,
  BarChart3,
  Users,
  Clock,
  Target,
  ArrowUpRight,
  Activity,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const stats = [
    {
      label: 'Total Patients',
      value: '1,234',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      label: 'Appointments',
      value: '48',
      change: '+8%',
      icon: Calendar,
      color: 'bg-green-50 text-green-600'
    },
    {
      label: 'AI Consultations',
      value: '156',
      change: '+23%',
      icon: Activity,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      label: 'Revenue',
      value: '$45,670',
      change: '+15%',
      icon: TrendingUp,
      color: 'bg-orange-50 text-orange-600'
    }
  ];

  const recentActivity = [
    { type: 'appointment', message: 'New appointment scheduled with John Doe', time: '5 min ago' },
    { type: 'ai_consult', message: 'AI analysis completed for patient #1234', time: '15 min ago' },
    { type: 'reminder', message: 'Follow-up reminder sent to 12 patients', time: '1 hour ago' },
    { type: 'report', message: 'Monthly report generated', time: '2 hours ago' }
  ];

  const quickActions = [
    { label: 'Schedule Appointment', icon: Calendar, action: () => {} },
    { label: 'AI Diagnostic', icon: Stethoscope, action: () => {} },
    { label: 'View Reports', icon: BarChart3, action: () => {} },
    { label: 'Patient Messages', icon: Bell, action: () => {} }
  ];

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                <Stethoscope className="text-white w-5 h-5" />
              </div>
              <span className="font-bold tracking-tight text-xl">DENTIST<span className="text-gray-400">AI</span></span>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-gray-900">
                    {user?.user_metadata?.name || user?.user_metadata?.username || 'User'}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {user?.email}
                  </div>
                </div>
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-700">
                  {getInitials(user?.user_metadata?.name || user?.user_metadata?.username)}
                </div>
                <button
                  onClick={async () => {
                    await signOut();
                    navigate('/');
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600 hover:text-red-600"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-gradient-to-r from-black to-gray-800 rounded-3xl p-8 text-white"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                Welcome back, {user?.user_metadata?.name || user?.user_metadata?.username || 'User'}! 👋
              </h1>
              <p className="text-gray-300">
                Here's what's happening with your practice today.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-all flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                New Appointment
              </button>
              <button className="bg-gray-700 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-600 transition-all flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                AI Analysis
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={cn('p-3 rounded-xl', stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                  {stat.change}
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-gray-600" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={action.action}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:border-black hover:bg-gray-50 transition-all group"
                >
                  <action.icon className="w-8 h-8 text-gray-600 mb-2 group-hover:text-black transition-colors" />
                  <span className="text-sm font-medium text-gray-700">{action.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-gray-600" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* AI Insights Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 border border-gray-100"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            AI Insights
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-green-900">Patient Retention Improved</h3>
                  <p className="text-sm text-green-700 mt-1">
                    Your follow-up completion rate has increased by 18% this month. Keep up the great work!
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-blue-900">New Patient Acquisition</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Based on current trends, you're projected to acquire 23 new patients this month.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
