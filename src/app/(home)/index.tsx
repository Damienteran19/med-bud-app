import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from "../../components/AppText";
import { Button } from "../../components/Button";
import { View, ScrollView, TextInput, Pressable } from "react-native";
import { useState, useEffect } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'medical-quick-notes';

type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
};

export default function IndexScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setNotes(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.log('Error loading notes:', error);
    }
  };

  const saveNotes = async (newNotes: Note[]) => {
    try {
      const jsonValue = JSON.stringify(newNotes);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
      setNotes(newNotes);
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  };

  const handleSaveNote = () => {
    if (!title.trim() || !content.trim()) return;

    const newNote: Note = {
      id: editingNote?.id || Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      date: new Date().toISOString()
    };

    let updatedNotes;
    if (editingNote) {
      updatedNotes = notes.map(n => n.id === editingNote.id ? newNote : n);
    } else {
      updatedNotes = [newNote, ...notes];
    }

    saveNotes(updatedNotes);
    resetForm();
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    const updatedNotes = notes.filter(n => n.id !== id);
    await saveNotes(updatedNotes);
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingNote(null);
    setShowForm(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
        <ScrollView className="flex-1 bg-gray-50">
        <View className="p-4">
            <AppText size="heading" bold className="mb-1">Health Dashboard</AppText>
            <AppText color="secondary" className="mb-6">
            Quick access to your health notes
            </AppText>

            {!showForm ? (
            <>
                <Button 
                title="Add Quick Note"
                onPress={() => setShowForm(true)}
                />

                <View className="mt-4">
                {notes.length === 0 ? (
                    <View className="items-center py-8">
                    <MaterialCommunityIcons 
                        name="note-text-outline" 
                        size={48} 
                        color="#d1d5db" 
                    />
                    <AppText color="secondary" center className="mt-2">
                        No quick notes yet. Add one to get started!
                    </AppText>
                    </View>
                ) : (
                    notes.map(note => (
                    <View 
                        key={note.id} 
                        className="bg-white p-4 rounded-lg mb-3 border border-gray-200"
                    >
                        <View className="flex-row justify-between items-start mb-2">
                        <AppText size="medium" bold className="flex-1 mb-0">
                            {note.title}
                        </AppText>
                        <View className="flex-row gap-2">
                            <Pressable onPress={() => handleEdit(note)}>
                            <MaterialCommunityIcons 
                                name="pencil" 
                                size={20} 
                                color="#14b8a6" 
                            />
                            </Pressable>
                            <Pressable onPress={() => handleDelete(note.id)}>
                            <MaterialCommunityIcons 
                                name="delete" 
                                size={20} 
                                color="#ef4444" 
                            />
                            </Pressable>
                        </View>
                        </View>
                        <AppText size="small" color="secondary" className="mb-2">
                        {note.content}
                        </AppText>
                        <AppText size="small" color="tertiary" className="mb-0">
                        {new Date(note.date).toLocaleDateString()}
                        </AppText>
                    </View>
                    ))
                )}
                </View>
            </>
            ) : (
            <View className="bg-white p-4 rounded-lg border border-gray-200">
                <AppText size="large" bold className="mb-4">
                {editingNote ? 'Edit Note' : 'New Quick Note'}
                </AppText>
                
                <AppText size="small" bold className="mb-1">Title *</AppText>
                <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., Medication Reminder"
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                />
                
                <AppText size="small" bold className="mb-1">Content *</AppText>
                <TextInput
                value={content}
                onChangeText={setContent}
                placeholder="Enter your note..."
                multiline
                numberOfLines={6}
                className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
                textAlignVertical="top"
                />

                <View className="gap-2">
                <Button 
                    title="Save"
                    onPress={handleSaveNote}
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