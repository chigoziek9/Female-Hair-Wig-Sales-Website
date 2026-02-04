import React from 'react';
import { motion } from 'motion/react';
import { Package, Calendar, DollarSign, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useWigContext } from '../context/WigContext';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

export const AdminDashboard: React.FC = () => {
  const { orders, bookings, products } = useWigContext();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;

  const stats = [
    { icon: Package, label: 'Total Products', value: products.length, color: 'text-blue-600' },
    { icon: DollarSign, label: 'Total Revenue', value: `₦${totalRevenue.toLocaleString()}`, color: 'text-green-600' },
    { icon: Calendar, label: 'Pending Orders', value: pendingOrders, color: 'text-amber-600' },
    { icon: Users, label: 'Bookings', value: bookings.length, color: 'text-purple-600' },
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your business operations</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className={`h-12 w-12 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Management Tabs */}
        <Card>
          <Tabs defaultValue="orders">
            <TabsList className="w-full justify-start border-b rounded-none">
              <TabsTrigger value="orders">Orders Management</TabsTrigger>
              <TabsTrigger value="bookings">Bookings Management</TabsTrigger>
              <TabsTrigger value="products">Products Management</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Recent Orders</h3>
                  <Badge variant="secondary">{orders.length} total</Badge>
                </div>
                {orders.length === 0 ? (
                  <p className="text-gray-600 text-center py-8">No orders yet</p>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 10).map(order => (
                      <Card key={order.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{order.id}</p>
                              <p className="text-sm text-gray-600">{order.customerInfo.name}</p>
                              <p className="text-sm text-gray-600">{order.customerInfo.phone}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-rose-600">₦{order.total.toLocaleString()}</p>
                              <Badge className="mt-1">{order.status}</Badge>
                            </div>
                          </div>
                          <div className="mt-3 flex gap-2">
                            <Button size="sm" variant="outline">View Details</Button>
                            <Button size="sm" variant="outline">Update Status</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="bookings" className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Service Bookings</h3>
                  <Badge variant="secondary">{bookings.length} total</Badge>
                </div>
                {bookings.length === 0 ? (
                  <p className="text-gray-600 text-center py-8">No bookings yet</p>
                ) : (
                  <div className="space-y-3">
                    {bookings.map(booking => (
                      <Card key={booking.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{booking.service.name}</p>
                              <p className="text-sm text-gray-600">
                                {booking.date} at {booking.time}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-rose-600">₦{booking.service.price.toLocaleString()}</p>
                              <Badge className="mt-1">{booking.status}</Badge>
                            </div>
                          </div>
                          <div className="mt-3 flex gap-2">
                            <Button size="sm" variant="outline">Confirm</Button>
                            <Button size="sm" variant="outline">Reschedule</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="products" className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Products Inventory</h3>
                  <Button className="bg-rose-600 hover:bg-rose-700">Add New Product</Button>
                </div>
                <div className="grid gap-4">
                  {products.slice(0, 5).map(product => (
                    <Card key={product.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-sm text-gray-600">
                              {product.category} • Stock: {product.stock}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">₦{product.price.toLocaleString()}</p>
                            <div className="mt-2 flex gap-2">
                              <Button size="sm" variant="outline">Edit</Button>
                              <Button size="sm" variant="outline">Delete</Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};
