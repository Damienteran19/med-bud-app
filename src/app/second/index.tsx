import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from "../../components/AppText";
import { Button } from "../../components/Button";
import { View, ScrollView, TextInput } from "react-native";
import { useState, useEffect } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'medical-info';

type MedicalInfo = {
  personalHistory: string;
  familyHistory: string;
  allergies: string;
  medications: string;
  conditions: string;
};

export default function MedicalInfoScreen() {
  const [medicalInfo, setMedicalInfo] = useState<MedicalInfo>({
    personalHistory: '',
    familyHistory: '',
    allergies: '',
    medications: '',
    conditions: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadMedicalInfo();
  }, []);

  const loadMedicalInfo = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setMedicalInfo(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.log('Error loading medical info:', error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const jsonValue = JSON.stringify(medicalInfo);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
      setTimeout(() => setIsSaving(false), 500);
    } catch (error) {
      console.error('Failed to save medical info:', error);
      setIsSaving(false);
    }
  };

  const updateField = (field: keyof MedicalInfo, value: string) => {
    setMedicalInfo(prev => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
        <ScrollView className="flex-1 bg-gray-50">
        <View className="p-4">
            <AppText size="heading" bold className="mb-1">Medical Information</AppText>
            <AppText color="secondary" className="mb-6">
            Store your personal and family medical history
            </AppText>

            {/* Personal History Section */}
            <View className="bg-white p-4 rounded-lg mb-4 border border-gray-200">
            <View className="flex-row items-center mb-4">
                <MaterialCommunityIcons name="account" size={24} color="#14b8a6" />
                <AppText size="large" bold className="ml-2 mb-0">Personal History</AppText>
            </View>
            
            <AppText size="small" bold className="mb-1">Medical Conditions</AppText>
            <TextInput
                value={medicalInfo.conditions}
                onChangeText={(text) => updateField('conditions', text)}
                placeholder="List any diagnosed conditions..."
                multiline
                numberOfLines={3}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
            />

            <AppText size="small" bold className="mb-1">Allergies</AppText>
            <TextInput
                value={medicalInfo.allergies}
                onChangeText={(text) => updateField('allergies', text)}
                placeholder="Food, medication, or environmental allergies..."
                multiline
                numberOfLines={2}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
            />

            <AppText size="small" bold className="mb-1">Current Medications</AppText>
            <TextInput
                value={medicalInfo.medications}
                onChangeText={(text) => updateField('medications', text)}
                placeholder="List medications, dosages, and frequency..."
                multiline
                numberOfLines={3}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
            />

            <AppText size="small" bold className="mb-1">Additional Personal History</AppText>
            <TextInput
                value={medicalInfo.personalHistory}
                onChangeText={(text) => updateField('personalHistory', text)}
                placeholder="Surgeries, hospitalizations, past conditions..."
                multiline
                numberOfLines={4}
                className="border border-gray-300 rounded-lg p-3 text-base"
                textAlignVertical="top"
            />
            </View>

            {/* Family History Section */}
            <View className="bg-white p-4 rounded-lg mb-4 border border-gray-200">
            <View className="flex-row items-center mb-4">
                <MaterialCommunityIcons name="account-group" size={24} color="#14b8a6" />
                <AppText size="large" bold className="ml-2 mb-0">Family History</AppText>
            </View>
            
            <TextInput
                value={medicalInfo.familyHistory}
                onChangeText={(text) => updateField('familyHistory', text)}
                placeholder="List family medical conditions, genetic disorders, or relevant health patterns..."
                multiline
                numberOfLines={6}
                className="border border-gray-300 rounded-lg p-3 text-base"
                textAlignVertical="top"
            />
            </View>

            <Button 
            title={isSaving ? "Saving..." : "Save Medical Information"}
            onPress={handleSave}
            disabled={isSaving}
            />
        </View>
        </ScrollView>
    </SafeAreaView>
  );
}