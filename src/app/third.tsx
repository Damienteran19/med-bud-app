import { AppText } from "../components/AppText";
import { Button } from "../components/Button";
import { View, ScrollView, TextInput, Pressable } from "react-native";
import { useState, useEffect } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const STORAGE_KEY = 'health-logs';

type HealthLog = {
  id: string;
  issue: string;
  symptoms: string;
  notes: string;
  date: string;
};

export default function ThirdScreen() {
  const [logs, setLogs] = useState<HealthLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingLog, setEditingLog] = useState<HealthLog | null>(null);
  const [formData, setFormData] = useState({
    issue: '',
    symptoms: '',
    notes: ''
  });

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setLogs(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.log('Error loading logs:', error);
    }
  };

  const saveLogs = async (newLogs: HealthLog[]) => {
    try {
      const jsonValue = JSON.stringify(newLogs);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
      setLogs(newLogs);
    } catch (error) {
      console.error('Failed to save logs:', error);
    }
  };

  const handleSaveLog = () => {
    if (!formData.issue.trim()) return;

    const newLog: HealthLog = {
      id: editingLog?.id || Date.now().toString(),
      issue: formData.issue.trim(),
      symptoms: formData.symptoms.trim(),
      notes: formData.notes.trim(),
      date: new Date().toISOString()
    };

    let updatedLogs;
    if (editingLog) {
      updatedLogs = logs.map(l => l.id === editingLog.id ? newLog : l);
    } else {
      updatedLogs = [newLog, ...logs];
    }

    saveLogs(updatedLogs);
    resetForm();
  };

  const handleEdit = (log: HealthLog) => {
    setEditingLog(log);
    setFormData({
      issue: log.issue,
      symptoms: log.symptoms,
      notes: log.notes
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    const updatedLogs = logs.filter(l => l.id !== id);
    await saveLogs(updatedLogs);
  };

  const resetForm = () => {
    setFormData({ issue: '', symptoms: '', notes: '' });
    setEditingLog(null);
    setShowForm(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <ScrollView>
        <View className="p-4">
          <AppText size="heading" bold className="mb-1">Health Logs</AppText>
          <AppText color="secondary" className="mb-6">
            Track ongoing health issues throughout the year
          </AppText>

          {!showForm ? (
            <>
              <Button 
                title="Log New Health Issue"
                onPress={() => setShowForm(true)}
              />

              <View className="mt-4">
                {logs.length === 0 ? (
                  <View className="items-center py-8">
                    <MaterialCommunityIcons 
                      name="clipboard-text-outline" 
                      size={48} 
                      color="#d1d5db" 
                    />
                    <AppText color="secondary" center className="mt-2">
                      No health logs yet. Add one to start tracking!
                    </AppText>
                  </View>
                ) : (
                  logs.map(log => (
                    <View 
                      key={log.id} 
                      className="bg-white p-4 rounded-lg mb-3 border border-gray-200"
                    >
                      <View className="flex-row justify-between items-start mb-2">
                        <View className="flex-1">
                          <AppText size="medium" bold className="mb-1">
                            {log.issue}
                          </AppText>
                          <AppText size="small" color="secondary" className="mb-0">
                            {new Date(log.date).toLocaleDateString()}
                          </AppText>
                        </View>
                        <View className="flex-row gap-2">
                          <Pressable onPress={() => handleEdit(log)}>
                            <MaterialCommunityIcons 
                              name="pencil" 
                              size={20} 
                              color="#14b8a6" 
                            />
                          </Pressable>
                          <Pressable onPress={() => handleDelete(log.id)}>
                            <MaterialCommunityIcons 
                              name="delete" 
                              size={20} 
                              color="#ef4444" 
                            />
                          </Pressable>
                        </View>
                      </View>
                      
                      {log.symptoms && (
                        <View className="mb-2">
                          <AppText size="small" bold className="mb-0">Symptoms:</AppText>
                          <AppText size="small" color="secondary">
                            {log.symptoms}
                          </AppText>
                        </View>
                      )}
                      
                      {log.notes && (
                        <AppText size="small" color="secondary">
                          {log.notes}
                        </AppText>
                      )}
                    </View>
                  ))
                )}
              </View>
            </>
          ) : (
            <View className="bg-white p-4 rounded-lg border border-gray-200">
              <AppText size="large" bold className="mb-4">
                {editingLog ? 'Edit Health Log' : 'New Health Log'}
              </AppText>
              
              <AppText size="small" bold className="mb-1">Health Issue *</AppText>
              <TextInput
                value={formData.issue}
                onChangeText={(text) => setFormData(prev => ({ ...prev, issue: text }))}
                placeholder="e.g., Headache, Stomach Pain, Allergic Reaction"
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
              />
              
              <AppText size="small" bold className="mb-1">Symptoms</AppText>
              <TextInput
                value={formData.symptoms}
                onChangeText={(text) => setFormData(prev => ({ ...prev, symptoms: text }))}
                placeholder="Describe symptoms..."
                multiline
                numberOfLines={3}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
              />

              <AppText size="small" bold className="mb-1">Additional Notes</AppText>
              <TextInput
                value={formData.notes}
                onChangeText={(text) => setFormData(prev => ({ ...prev, notes: text }))}
                placeholder="Duration, severity, triggers, treatments tried..."
                multiline
                numberOfLines={4}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
              />

              <View className="gap-2">
                <Button 
                  title="Save Log"
                  onPress={handleSaveLog}
                />
                <Button 
                  title="Cancel"
                  theme="secondary"
                  onPress={resetForm}
                />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}