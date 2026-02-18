import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';

interface PaymentScreenProps {
  courseName: string;
  coursePrice: number;
  onPaymentSuccess: () => void;
  onBack: () => void;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    padding: 24,
  },
  header: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  courseIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  courseName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 32,
    fontWeight: '800',
    color: '#6366F1',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 12,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#475569',
    flex: 1,
  },
  paymentMethod: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  paymentOptionSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#EEF2FF',
  },
  paymentIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  paymentDesc: {
    fontSize: 14,
    color: '#64748b',
  },
  button: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonDisabled: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  backButton: {
    backgroundColor: '#64748b',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  note: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default function PaymentScreen({
  courseName,
  coursePrice,
  onPaymentSuccess,
  onBack,
}: PaymentScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const courseIcons: Record<string, string> = {
    'HTML': '🌐',
    'CSS': '🎨',
    'JavaScript': '⚡',
    'React.js': '⚛️',
    'Angular': '🅰️',
    'Next.js': '▲',
    'Node.js': '💚',
  };

  const courseFeatures = [
    '📚 12 detailed lessons',
    '🎯 Step-by-step learning',
    '💻 Hands-on projects',
    '🧩 Interactive exercises',
    '📝 Practice quizzes',
    '🏆 Certificate of completion',
    '📱 Mobile-friendly learning',
    '🔄 Lifetime access',
  ];

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Pay with your bank card',
      icon: '💳',
    },
    {
      id: 'transfer',
      name: 'Bank Transfer',
      description: 'Direct bank transfer',
      icon: '🏦',
    },
    {
      id: 'ussd',
      name: 'USSD Payment',
      description: 'Dial *123*456# to pay',
      icon: '📞',
    },
  ];

  const handlePayment = async () => {
    if (!selectedPayment) {
      Alert.alert('Payment Method Required', 'Please select a payment method to continue.');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Payment Successful! 🎉',
        `You have successfully enrolled in ${courseName} course. You can now start learning!`,
        [
          {
            text: 'Start Learning!',
            onPress: onPaymentSuccess,
          },
        ]
      );
    }, 2000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.courseIcon}>
          {courseIcons[courseName] || '📚'}
        </Text>
        <Text style={styles.courseName}>{courseName} Course</Text>
        <Text style={styles.price}>₦{coursePrice.toLocaleString()}</Text>
        <Text style={styles.description}>
          Complete course with 12 detailed lessons, projects, and certification
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌟 What You'll Get</Text>
        {courseFeatures.map((feature, index) => (
          <View key={index} style={styles.feature}>
            <Text style={styles.featureIcon}>✅</Text>
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>

      <View style={styles.paymentMethod}>
        <Text style={styles.sectionTitle}>💳 Choose Payment Method</Text>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentOption,
              selectedPayment === method.id && styles.paymentOptionSelected,
            ]}
            onPress={() => setSelectedPayment(method.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.paymentIcon}>{method.icon}</Text>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentName}>{method.name}</Text>
              <Text style={styles.paymentDesc}>{method.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, (!selectedPayment || isProcessing) && styles.buttonDisabled]}
        onPress={handlePayment}
        disabled={!selectedPayment || isProcessing}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {isProcessing ? 'Processing...' : `Pay ₦${coursePrice.toLocaleString()}`}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
        <Text style={styles.backButtonText}>← Back to Courses</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Secure payment powered by CodeKid Payment System
      </Text>
    </ScrollView>
  );
}
