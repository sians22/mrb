import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Package, Clock, CheckCircle, Truck, LogOut, Bell, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrderContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const { getUnreadCount } = useNotifications();
  const { t } = useTranslation();
  
  const userOrders = orders.filter(order => order.customerId === user.id);
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'accepted': return <Truck className="w-4 h-4" />;
      case 'in-transit': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getStatusText = (status) => {
    return t(`order.status.${status}`);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'accepted': return 'status-accepted';
      case 'in-transit': return 'status-in-transit';
      case 'delivered': return 'status-delivered';
      default: return 'status-pending';
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('dashboard.customer.title')}</title>
        <meta name="description" content={t('dashboard.customer.description')} />
      </Helmet>

      <div className="min-h-screen p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{t('dashboard.customer.welcome', { name: user.name })}</h1>
              <p className="text-gray-300">{t('dashboard.customer.welcome.description')}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Button variant="outline" size="icon" className="bg-white/10 border-white/20">
                  <Bell className="w-4 h-4" />
                </Button>
                {getUnreadCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center notification-badge">
                    {getUnreadCount()}
                  </span>
                )}
              </div>
              
              <Button 
                variant="outline" 
                onClick={logout}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t('logout.button')}
              </Button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">{t('dashboard.customer.total_orders')}</p>
                    <p className="text-2xl font-bold text-white">{userOrders.length}</p>
                  </div>
                  <Package className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">{t('dashboard.customer.pending')}</p>
                    <p className="text-2xl font-bold text-white">
                      {userOrders.filter(o => o.status === 'pending').length}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">{t('dashboard.customer.in_transit')}</p>
                    <p className="text-2xl font-bold text-white">
                      {userOrders.filter(o => ['accepted', 'in-transit'].includes(o.status)).length}
                    </p>
                  </div>
                  <Truck className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">{t('dashboard.customer.delivered')}</p>
                    <p className="text-2xl font-bold text-white">
                      {userOrders.filter(o => o.status === 'delivered').length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 flex flex-wrap gap-4"
          >
            <Link to="/customer/create-order">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                {t('dashboard.customer.create_order')}
              </Button>
            </Link>
            
            <Link to="/farm-bot">
              <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                <Bot className="w-4 h-4 mr-2" />
                Farm Bot
              </Button>
            </Link>
          </motion.div>

          {/* Orders List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="text-white">{t('dashboard.customer.my_orders')}</CardTitle>
                <CardDescription className="text-gray-300">
                  {t('dashboard.customer.my_orders.description')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-400">{t('dashboard.customer.no_orders')}</p>
                    <Link to="/customer/create-order">
                      <Button className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600">
                        {t('dashboard.customer.create_first_order')}
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((order, index) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="order-card bg-white/5 p-4 rounded-lg"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-white">{t('order.id', {id: order.id})}</h3>
                            <p className="text-sm text-gray-300">{order.description}</p>
                          </div>
                          <span className={`status-badge ${getStatusClass(order.status)}`}>
                            {getStatusIcon(order.status)}
                            <span className="ml-1">{getStatusText(order.status)}</span>
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-400">{t('order.distance')}</p>
                            <p className="text-white">{order.distance} km</p>
                          </div>
                          <div>
                            <p className="text-gray-400">{t('order.price')}</p>
                            <p className="text-white">{order.price} TL</p>
                          </div>
                          <div>
                            <p className="text-gray-400">{t('order.date')}</p>
                            <p className="text-white">
                              {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">{t('order.courier')}</p>
                            <p className="text-white">{order.courierName || t('order.courier.unassigned')}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CustomerDashboard;