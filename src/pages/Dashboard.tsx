/**
 * File: Dashboard.tsx
 * Description: Admin dashboard placeholder showing mock statistics
 * 🔹 Notes: Connect to real backend endpoints for live data
 */

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, ShoppingCart, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { mockDashboardStats } from "@/data/mockData";

const Dashboard = () => {
  // 🔹 ID: DASHBOARD_STATS_FETCH - Replace with GET /api/admin/stats
  const stats = mockDashboardStats;

  const statCards = [
    {
      title: "Total Vendors",
      value: stats.totalVendors,
      description: "Active registered vendors",
      icon: Users,
      trend: "+12% from last month",
      color: "text-primary"
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      description: "Listed on marketplace",
      icon: Package,
      trend: "+8% from last month",
      color: "text-secondary"
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      description: "All-time orders",
      icon: ShoppingCart,
      trend: "+23% from last month",
      color: "text-accent"
    },
    {
      title: "Revenue",
      value: `$${stats.revenue.toLocaleString()}`,
      description: "Total platform revenue",
      icon: DollarSign,
      trend: "+15% from last month",
      color: "text-green-600"
    }
  ];

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Admin overview of Mavambo Market platform
          </p>
        </motion.div>

        {/* Development Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 border-accent bg-accent/5">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Development Mode</h3>
                  <p className="text-sm text-muted-foreground">
                    This dashboard is currently displaying mock data. Connect to backend endpoints 
                    to see real-time statistics and analytics.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    <strong>🔹 Backend Integration Points:</strong> Check README.md for API endpoint details
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mb-2">{stat.description}</p>
                  <div className="flex items-center text-xs">
                    <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                    <span className="text-green-600 font-medium">{stat.trend}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Dashboard Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                {/* 🔹 ID: RECENT_ACTIVITY_FETCH - Connect to GET /api/admin/activity */}
                <div className="space-y-4">
                  {[
                    { event: "New vendor registered", time: "2 hours ago" },
                    { event: "Product approval pending", time: "3 hours ago" },
                    { event: "Order completed", time: "5 hours ago" },
                  ].map((activity, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-sm">{activity.event}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Vendors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Top Vendors</CardTitle>
                <CardDescription>Best performing vendors this month</CardDescription>
              </CardHeader>
              <CardContent>
                {/* 🔹 ID: TOP_VENDORS_FETCH - Connect to GET /api/admin/top-vendors */}
                <div className="space-y-4">
                  {[
                    { name: "Grace Moyo", sales: 234 },
                    { name: "Tendai Ndlovu", sales: 189 },
                    { name: "John Chikwanha", sales: 156 },
                  ].map((vendor, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-sm font-medium">{vendor.name}</span>
                      <span className="text-sm text-muted-foreground">{vendor.sales} sales</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
