import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';

export default function App() {
  const [waterIntake, setWaterIntake] = useState(1200);
  const [dailyGoal] = useState(2500);
  const [nextReminder, setNextReminder] = useState(45);
  const [modalVisible, setModalVisible] = useState(false);
  const [customAmount, setCustomAmount] = useState('');

  const percentage = Math.round((waterIntake / dailyGoal) * 100);

  useEffect(() => {
    const timer = setInterval(() => {
      setNextReminder((prev) => (prev > 0 ? prev - 1 : 45));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const addWater = (amount: number) => {
    const newIntake = Math.min(waterIntake + amount, dailyGoal);
    
    if (newIntake === dailyGoal && waterIntake < dailyGoal) {
      Alert.alert('🎉 Goal Achieved!', 'You reached your daily hydration goal!');
    }
    
    setWaterIntake(newIntake);
    setNextReminder(45);
  };

  const handleCustomAmount = () => {
    const amount = parseInt(customAmount);
    if (amount && amount > 0) {
      addWater(amount);
      setCustomAmount('');
      setModalVisible(false);
    } else {
      Alert.alert('Invalid Amount', 'Please enter a valid number');
    }
  };

  const resetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Reset your water intake for today?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', onPress: () => setWaterIntake(0) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Stay Hydrated!</Text>
          <TouchableOpacity onPress={resetProgress} style={styles.settings}>
            <Text style={styles.settingsText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Goal */}
        <View style={styles.goalBox}>
          <Text style={styles.goalText}>💧 Today's Goal: {dailyGoal} ml</Text>
        </View>

        {/* Progress Circle */}
        <View style={styles.progressBox}>
          <View style={styles.circle}>
            <Text style={styles.bigNumber}>{waterIntake} ml</Text>
            <Text style={styles.smallText}>of {dailyGoal} ml</Text>
            <Text style={styles.percent}>{percentage}% Completed</Text>
          </View>
        </View>

        {/* Add Water Buttons */}
        <View style={styles.actionBox}>
          <Text style={styles.actionTitle}>Keep Drinking!</Text>
          <Text style={styles.actionSubtitle}>Add Your Water Intake</Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={styles.waterButton} 
              onPress={() => addWater(200)}
            >
              <Text style={styles.buttonText}>+200 ml</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.waterButton} 
              onPress={() => addWater(300)}
            >
              <Text style={styles.buttonText}>+300 ml</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={styles.waterButton} 
              onPress={() => addWater(500)}
            >
              <Text style={styles.buttonText}>+500 ml</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.customButton} 
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.buttonText}>Custom</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Cards */}
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🔔</Text>
            <Text style={styles.infoLabel}>Next Reminder</Text>
            <Text style={styles.infoValue}>In {nextReminder} minutes</Text>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>💧</Text>
            <Text style={styles.infoLabel}>Daily Total</Text>
            <Text style={styles.infoValue}>{waterIntake} / {dailyGoal} ml</Text>
          </View>
        </View>

      </ScrollView>

      {/* Custom Amount Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Enter Custom Amount</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Amount in ml"
              keyboardType="numeric"
              value={customAmount}
              onChangeText={setCustomAmount}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setModalVisible(false);
                  setCustomAmount('');
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.modalButton}
                onPress={handleCustomAmount}
              >
                <Text style={styles.buttonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2563eb',
  },
  content: {
    padding: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  settings: {
    backgroundColor: '#3b82f6',
    padding: 10,
    borderRadius: 8,
  },
  settingsText: {
    color: '#fff',
    fontSize: 14,
  },
  goalBox: {
    marginBottom: 30,
  },
  goalText: {
    fontSize: 18,
    color: '#fff',
  },
  goalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressBox: {
    alignItems: 'center',
    marginVertical: 30,
  },
  circle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#1e40af',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 15,
    borderColor: '#60a5fa',
  },
  bigNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  smallText: {
    fontSize: 14,
    color: '#bfdbfe',
    marginTop: 5,
  },
  percent: {
    fontSize: 16,
    color: '#fff',
    marginTop: 10,
    fontWeight: '600',
  },
  actionBox: {
    backgroundColor: '#1e40af',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  actionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#bfdbfe',
    textAlign: 'center',
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  waterButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 15,
    margin: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  customButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 15,
    margin: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#1e40af',
    padding: 15,
    margin: 5,
    borderRadius: 12,
  },
  infoIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  infoLabel: {
    fontSize: 12,
    color: '#bfdbfe',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#1e3a8a',
    padding: 25,
    borderRadius: 15,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
  },
  modalButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 12,
    margin: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
});