
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Package, Truck, Settings, LogOut, Bell, Plus, Edit, Trash2, DollarSign, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrderContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { orders, pricingRules, updatePricingRules } = useOrders();
  const { getUnreadCount, sendNotification } = useNotifications();
  
  const [users, setUsers] = useState([]);
  const [siteSettings, setSiteSettings] = useState({
    siteName: 'Kurye Sistemi',
    siteTheme: 'default',
    siteLogo: ''
  });
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    name: '',
    role: 'customer'
  });
  const [editingPricing, setEditingPricing] = useState(false);
  const [tempPricingRules, setTempPricingRules] = useState([]);
  const [notificationData, setNotificationData] = useState({
    targetRole: 'all',
    title: '',
    message: ''
  });

  useEffect(() => {
    const savedUsers = localStorage.getItem('users');
    const savedSettings = localStorage.getItem('siteSettings');
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
    
    if (savedSettings) {
      setSiteSettings(JSON.parse(savedSettings));
    }
    
    setTempPricingRules([...pricingRules]);
  }, [pricingRules]);

  const handleCreateUser = () => {
    if (!newUser.username || !newUser.password || !newUser.name) {
      toast({
        title: "Hata",
        description: "Lütfen tüm alanları doldurun",
        variant: "destructive"
      });
      return;
    }

    const existingUser = users.find(u => u.username === newUser.username);
    if (existingUser) {
      toast({
        title: "Hata",
        description: "Bu kullanıcı adı zaten kullanılıyor",
        variant: "destructive"
      });
      return;
    }

    const user = {
      id: Date.now().toString(),
      ...newUser
    };

    const updatedUsers = [...users, user];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    setNewUser({
      username: '',
      password: '',
      name: '',
      role: 'customer'
    });

    toast({
      title: "Başarılı",
      description: "Kullanıcı başarıyla oluşturuldu"
    });
  };

  const handleDeleteUser = (userId) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    toast({
      title: "Başarılı",
      description: "Kullanıcı başarıyla silindi"
    });
  };

  const handleSaveSettings = () => {
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    toast({
      title: "Başarılı",
      description: "Site ayarları güncellendi"
    });
  };

  const handleSavePricing = () => {
    updatePricingRules(tempPricingRules);
    setEditingPricing(false);
  };

  const handleAddPricingRule = () => {
    setTempPricingRules([
      ...tempPricingRules,
      { minDistance: 0, maxDistance: 0, price: 0 }
    ]);
  };

  const handleUpdatePricingRule = (index, field, value) => {
    const updated = [...tempPricingRules];
    updated[index][field] = parseFloat(value) || 0;
    setTempPricingRules(updated);
  };

  const handleDeletePricingRule = (index) => {
    const updated = tempPricingRules.filter((_, i) => i !== index);
    setTempPricingRules(updated);
  };

  const handleSendNotification = () => {
    if (!notificationData.title || !notificationData.message) {
      toast({
        title: "Hata",
        description: "Lütfen başlık ve mesaj alanlarını doldurun",
        variant: "destructive"
      });
      return;
    }

    sendNotification(
      notificationData.targetRole,
      notificationData.title,
      notificationData.message,
      'info'
    );

    setNotificationData({
      targetRole: 'all',
      title: '',
      message: ''
    });

    toast({
      title: "Başarılı",
      description: "Bildirim gönderildi"
    });
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.price, 0);
  const customerCount = users.filter(u => u.role === 'customer').length;
  const courierCount = users.filter(u => u.role === 'courier').length;

  return (
    <>
      <Helmet>
        <title>Admin Paneli - Kurye Yönetim Sistemi</title>
        <meta name="description" content="Kurye sistemini yönetin ve kontrol edin" />
      </Helmet>

      <div className="min-h-screen p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Admin Paneli</h1>
              <p className="text-gray-300">Sistem yönetimi ve kontrol paneli</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/farmbot">
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <Bot className="w-4 h-4 mr-2" />
                  Farm Bot
                </Button>
              </Link>
              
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
                Çıkış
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
                    <p className="text-sm text-gray-300">Toplam Sipariş</p>
                    <p className="text-2xl font-bold text-white">{orders.length}</p>
                  </div>
                  <Package className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Müşteri Sayısı</p>
                    <p className="text-2xl font-bold text-white">{customerCount}</p>
                  </div>
                  <Users className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Kurye Sayısı</p>
                    <p className="text-2xl font-bold text-white">{courierCount}</p>
                  </div>
                  <Truck className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Toplam Gelir</p>
                    <p className="text-2xl font-bold text-white">{totalRevenue} TL</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs defaultValue="users" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-white/10">
                <TabsTrigger value="users">Kullanıcılar</TabsTrigger>
                <TabsTrigger value="orders">Siparişler</TabsTrigger>
                <TabsTrigger value="pricing">Fiyatlandırma</TabsTrigger>
                <TabsTrigger value="notifications">Bildirimler</TabsTrigger>
                <TabsTrigger value="settings">Ayarlar</TabsTrigger>
              </TabsList>

              {/* Users Tab */}
              <TabsContent value="users">
                <Card className="glass-effect border-white/20">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-white">Kullanıcı Yönetimi</CardTitle>
                        <CardDescription className="text-gray-300">
                          Sistem kullanıcılarını yönetin
                        </CardDescription>
                      </div>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
                            <Plus className="w-4 h-4 mr-2" />
                            Yeni Kullanıcı
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-gray-900 border-white/20">
                          <DialogHeader>
                            <DialogTitle className="text-white">Yeni Kullanıcı Oluştur</DialogTitle>
                            <DialogDescription className="text-gray-300">
                              Yeni kullanıcı bilgilerini girin
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div>
                              <Label className="text-white">Kullanıcı Adı</Label>
                              <Input
                                value={newUser.username}
                                onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                                className="bg-white/10 border-white/20 text-white"
                              />
                            </div>
                            
                            <div>
                              <Label className="text-white">Şifre</Label>
                              <Input
                                type="password"
                                value={newUser.password}
                                onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                                className="bg-white/10 border-white/20 text-white"
                              />
                            </div>
                            
                            <div>
                              <Label className="text-white">Ad Soyad</Label>
                              <Input
                                value={newUser.name}
                                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                                className="bg-white/10 border-white/20 text-white"
                              />
                            </div>
                            
                            <div>
                              <Label className="text-white">Rol</Label>
                              <select
                                value={newUser.role}
                                onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                              >
                                <option value="customer">Müşteri</option>
                                <option value="courier">Kurye</option>
                                <option value="admin">Admin</option>
                              </select>
                            </div>
                            
                            <Button onClick={handleCreateUser} className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
                              Kullanıcı Oluştur
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      {users.map((user) => (
                        <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                          <div>
                            <h3 className="font-semibold text-white">{user.name}</h3>
                            <p className="text-sm text-gray-300">@{user.username}</p>
                            <span className={`inline-block px-2 py-1 rounded text-xs ${
                              user.role === 'admin' ? 'bg-red-500/20 text-red-300' :
                              user.role === 'courier' ? 'bg-blue-500/20 text-blue-300' :
                              'bg-green-500/20 text-green-300'
                            }`}>
                              {user.role === 'admin' ? 'Admin' : user.role === 'courier' ? 'Kurye' : 'Müşteri'}
                            </span>
                          </div>
                          
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
                            disabled={user.id === '1'} // Admin kullanıcısını silmeyi engelle
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <Card className="glass-effect border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Sipariş Yönetimi</CardTitle>
                    <CardDescription className="text-gray-300">
                      Tüm siparişleri görüntüleyin ve yönetin
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="p-4 bg-white/5 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-white">Sipariş #{order.id}</h3>
                              <p className="text-sm text-gray-300">{order.description}</p>
                            </div>
                            <span className={`status-badge ${
                              order.status === 'pending' ? 'status-pending' :
                              order.status === 'accepted' ? 'status-accepted' :
                              order.status === 'in-transit' ? 'status-in-transit' :
                              'status-delivered'
                            }`}>
                              {order.status === 'pending' ? 'Bekliyor' :
                               order.status === 'accepted' ? 'Kabul Edildi' :
                               order.status === 'in-transit' ? 'Yolda' : 'Teslim Edildi'}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-400">Müşteri</p>
                              <p className="text-white">{order.customerName}</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Kurye</p>
                              <p className="text-white">{order.courierName || 'Atanmadı'}</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Mesafe</p>
                              <p className="text-white">{order.distance} km</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Fiyat</p>
                              <p className="text-white">{order.price} TL</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Pricing Tab */}
              <TabsContent value="pricing">
                <Card className="glass-effect border-white/20">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-white">Fiyatlandırma Kuralları</CardTitle>
                        <CardDescription className="text-gray-300">
                          Mesafe bazlı fiyatlandırma kurallarını yönetin
                        </CardDescription>
                      </div>
                      
                      {!editingPricing ? (
                        <Button 
                          onClick={() => setEditingPricing(true)}
                          className="bg-gradient-to-r from-blue-500 to-purple-600"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Düzenle
                        </Button>
                      ) : (
                        <div className="flex gap-2">
                          <Button 
                            onClick={handleSavePricing}
                            className="bg-gradient-to-r from-green-500 to-blue-500"
                          >
                            Kaydet
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => {
                              setEditingPricing(false);
                              setTempPricingRules([...pricingRules]);
                            }}
                            className="bg-white/10 border-white/20"
                          >
                            İptal
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      {tempPricingRules.map((rule, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                          <div className="flex-1">
                            <Label className="text-white">Min Mesafe (km)</Label>
                            <Input
                              type="number"
                              value={rule.minDistance}
                              onChange={(e) => handleUpdatePricingRule(index, 'minDistance', e.target.value)}
                              disabled={!editingPricing}
                              className="bg-white/10 border-white/20 text-white"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <Label className="text-white">Max Mesafe (km)</Label>
                            <Input
                              type="number"
                              value={rule.maxDistance}
                              onChange={(e) => handleUpdatePricingRule(index, 'maxDistance', e.target.value)}
                              disabled={!editingPricing}
                              className="bg-white/10 border-white/20 text-white"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <Label className="text-white">Fiyat (TL)</Label>
                            <Input
                              type="number"
                              value={rule.price}
                              onChange={(e) => handleUpdatePricingRule(index, 'price', e.target.value)}
                              disabled={!editingPricing}
                              className="bg-white/10 border-white/20 text-white"
                            />
                          </div>
                          
                          {editingPricing && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeletePricingRule(index)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      
                      {editingPricing && (
                        <Button 
                          onClick={handleAddPricingRule}
                          variant="outline"
                          className="w-full bg-white/10 border-white/20"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Yeni Kural Ekle
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications">
                <Card className="glass-effect border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Bildirim Gönder</CardTitle>
                    <CardDescription className="text-gray-300">
                      Kullanıcılara bildirim gönderin
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Hedef Grup</Label>
                      <select
                        value={notificationData.targetRole}
                        onChange={(e) => setNotificationData({...notificationData, targetRole: e.target.value})}
                        className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                      >
                        <option value="all">Tüm Kullanıcılar</option>
                        <option value="customer">Müşteriler</option>
                        <option value="courier">Kuryeler</option>
                        <option value="admin">Adminler</option>
                      </select>
                    </div>
                    
                    <div>
                      <Label className="text-white">Başlık</Label>
                      <Input
                        value={notificationData.title}
                        onChange={(e) => setNotificationData({...notificationData, title: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Bildirim başlığı"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-white">Mesaj</Label>
                      <textarea
                        value={notificationData.message}
                        onChange={(e) => setNotificationData({...notificationData, message: e.target.value})}
                        className="w-full p-2 rounded bg-white/10 border border-white/20 text-white placeholder:text-gray-400"
                        placeholder="Bildirim mesajı"
                        rows={4}
                      />
                    </div>
                    
                    <Button 
                      onClick={handleSendNotification}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600"
                    >
                      Bildirim Gönder
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <Card className="glass-effect border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Site Ayarları</CardTitle>
                    <CardDescription className="text-gray-300">
                      Site genel ayarlarını yönetin
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Site Adı</Label>
                      <Input
                        value={siteSettings.siteName}
                        onChange={(e) => setSiteSettings({...siteSettings, siteName: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-white">Site Teması</Label>
                      <select
                        value={siteSettings.siteTheme}
                        onChange={(e) => setSiteSettings({...siteSettings, siteTheme: e.target.value})}
                        className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                      >
                        <option value="default">Varsayılan</option>
                        <option value="dark">Koyu</option>
                        <option value="light">Açık</option>
                      </select>
                    </div>
                    
                    <div>
                      <Label className="text-white">Site Logosu URL</Label>
                      <Input
                        value={siteSettings.siteLogo}
                        onChange={(e) => setSiteSettings({...siteSettings, siteLogo: e.target.value})}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="Logo URL'si"
                      />
                    </div>
                    
                    <Button 
                      onClick={handleSaveSettings}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600"
                    >
                      Ayarları Kaydet
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
