import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useWigContext } from '../context/WigContext';
import { toast } from 'sonner';

export const Services: React.FC = () => {
  const { services, createBooking } = useWigContext();
  const [selectedService, setSelectedService] = useState<any>(null);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    notes: '',
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    createBooking({
      service: selectedService,
      date: formData.date,
      time: formData.time,
      status: 'pending',
    });

    toast.success('Booking created successfully! We will contact you soon.');
    setFormData({ date: '', time: '', notes: '' });
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Wig Services</h1>
          <p className="text-gray-600 text-lg">
            Professional wig revamping, styling, and maintenance services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4 min-h-[60px]">{service.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-2xl font-bold text-rose-600">
                        ₦{service.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500">{service.duration}</p>
                    </div>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full bg-rose-600 hover:bg-rose-700"
                        onClick={() => setSelectedService(service)}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Book {service.name}</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleBooking} className="space-y-4 mt-4">
                        <div>
                          <Label htmlFor="date">Preferred Date</Label>
                          <Input
                            id="date"
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                        <div>
                          <Label htmlFor="time">Preferred Time</Label>
                          <Input
                            id="time"
                            type="time"
                            required
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="notes">Additional Notes (Optional)</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any special requests or information..."
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          />
                        </div>
                        <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700">
                          Confirm Booking
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
