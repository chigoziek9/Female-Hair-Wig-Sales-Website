import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Users, Sparkles } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About LuxeWigs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for premium quality wigs and professional hair services
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1626383137804-ff908d2753a2?w=800"
              alt="Our Story"
              className="rounded-xl shadow-xl w-full h-96 object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Founded in 2020, LuxeWigs was born from a passion for helping women look and feel their best. 
              We started with a simple mission: to provide high-quality, affordable wigs and exceptional 
              service to our customers.
            </p>
            <p className="text-gray-700 mb-4">
              Over the years, we've grown from a small boutique to a trusted name in the hair industry, 
              serving thousands of satisfied customers across Nigeria and beyond. Our commitment to quality, 
              authenticity, and customer satisfaction remains unwavering.
            </p>
            <p className="text-gray-700">
              Today, we offer not just premium wigs, but also professional revamping and styling services, 
              ensuring that every customer gets the perfect look they deserve.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Our Values
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Award, title: 'Quality First', desc: '100% authentic virgin hair, no compromises' },
              { icon: Heart, title: 'Customer Love', desc: 'Your satisfaction is our top priority' },
              { icon: Users, title: 'Expert Team', desc: 'Professional stylists with years of experience' },
              { icon: Sparkles, title: 'Innovation', desc: 'Latest styles and trends, always' },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8">
                    <value.icon className="h-12 w-12 text-rose-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-700 text-lg mb-8 max-w-3xl mx-auto">
            We're more than just a wig shop. We're your partners in beauty, offering personalized 
            service, expert advice, and the highest quality products. From selection to installation 
            to maintenance, we're with you every step of the way.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <p className="text-4xl font-bold text-rose-600 mb-2">5000+</p>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-rose-600 mb-2">50+</p>
              <p className="text-gray-600">Wig Varieties</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-rose-600 mb-2">4+ Years</p>
              <p className="text-gray-600">In Business</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
