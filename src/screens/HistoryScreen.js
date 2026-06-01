import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Alert,
  SectionList,
} from 'react-native';
import { storageService } from '../services/storageService';
import { DIFFICULTIES, GAME_MODE_NAMES } from '../constants/difficulties';
import { useFocusEffect } from '@react-navigation/native';

export const HistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('all');

  useFocusEffect(
    React.useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await storageService.getHistory();
      setHistory(data);
      filterHistory(data, 'all');
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el historial');
    } finally {
      setLoading(false);
    }
  };

  const filterHistory = (data, filter) => {
    let filtered = [...data];

    if (filter !== 'all') {
      filtered = filtered.filter((item) => item.difficulty === filter);
    }

    filtered.sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );

    setFilteredHistory(filtered);
    setSelectedFilter(filter);
  };

  const handleDeleteAll = () => {
    Alert.alert(
      'Eliminar Historial',
      '¿Está seguro de que desea eliminar todo el historial?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          onPress: async () => {
            try {
              await storageService.clearHistory();
              setHistory([]);
              setFilteredHistory([]);
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el historial');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleDeleteItem = (id) => {
    Alert.alert('Eliminar Registro', '¿Deseas eliminar este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        onPress: async () => {
          const updatedHistory = history.filter((item) => item.id !== id);
          try {
            await storageService.clearHistory();
            await Promise.all(
              updatedHistory.map((item) =>
                storageService.addGameToHistory(item)
              )
            );
            setHistory(updatedHistory);
            filterHistory(updatedHistory, selectedFilter);
          } catch (error) {
            Alert.alert('Error', 'No se pudo eliminar el registro');
          }
        },
        style: 'destructive',
      },
    ]);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('es-ES') +
      ' ' +
      date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  const renderHistoryItem = ({ item }) => {
    const diffConfig = DIFFICULTIES[item.difficulty];
    const accuracyColor = item.accuracy >= 80 ? '#4CAF50' : item.accuracy >= 60 ? '#FFC107' : '#FF5252';

    return (
      <View style={styles.historyItem}>
        <View style={styles.itemHeader}>
          <View>
            <Text style={styles.itemTitle}>
              {diffConfig.name} • {GAME_MODE_NAMES[item.gameMode]}
            </Text>
            <Text style={styles.itemDate}>{formatDate(item.timestamp)}</Text>
          </View>
          <Text style={[styles.itemScore, { color: accuracyColor }]}>
            {item.totalScore}
          </Text>
        </View>

        <View style={styles.itemStats}>
          <View style={styles.itemStatBox}>
            <Text style={styles.itemStatLabel}>Precisión</Text>
            <Text style={styles.itemStatValue}>{item.accuracy}%</Text>
          </View>

          <View style={styles.itemStatBox}>
            <Text style={styles.itemStatLabel}>Correctas</Text>
            <Text style={styles.itemStatValue}>{item.correctAnswers}</Text>
          </View>

          <View style={styles.itemStatBox}>
            <Text style={styles.itemStatLabel}>Total</Text>
            <Text style={styles.itemStatValue}>{item.total}</Text>
          </View>

          <View style={styles.itemStatBox}>
            <Text style={styles.itemStatLabel}>Tiempo Prom.</Text>
            <Text style={styles.itemStatValue}>{item.averageTime}s</Text>
          </View>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteItem(item.id)}
          >
            <Text style={styles.deleteButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 Historial</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'all' && styles.filterButtonActive,
          ]}
          onPress={() => filterHistory(history, 'all')}
        >
          <Text
            style={[
              styles.filterButtonText,
              selectedFilter === 'all' && styles.filterButtonTextActive,
            ]}
          >
            Todos
          </Text>
        </TouchableOpacity>

        {Object.entries(DIFFICULTIES).map(([key, value]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.filterButton,
              selectedFilter === key && styles.filterButtonActive,
            ]}
            onPress={() => filterHistory(history, key)}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedFilter === key && styles.filterButtonTextActive,
              ]}
            >
              {value.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <Text style={styles.loadingText}>Cargando...</Text>
      ) : filteredHistory.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>📭 No hay registros</Text>
          <Text style={styles.emptyStateSubtext}>
            Juega partidas para ver tu historial aquí
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredHistory}
          renderItem={renderHistoryItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}

      {filteredHistory.length > 0 && (
        <TouchableOpacity
          style={styles.deleteAllButton}
          onPress={handleDeleteAll}
        >
          <Text style={styles.deleteAllButtonText}>🗑️ Eliminar Todo</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#2196F3',
  },
  filterButtonText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  historyItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 12,
    color: '#999',
  },
  itemScore: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  itemStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemStatBox: {
    alignItems: 'center',
  },
  itemStatLabel: {
    fontSize: 10,
    color: '#999',
    marginBottom: 3,
  },
  itemStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  deleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 32,
    marginBottom: 10,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
  },
  loadingText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
    color: '#666',
  },
  deleteAllButton: {
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#FF5252',
    alignItems: 'center',
  },
  deleteAllButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
