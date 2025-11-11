/**
 * Componente de Barra de Estatísticas
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CONSTANTS } from '../utils/constants';

interface StatsBarProps {
  total: number;
  completed: number;
  active: number;
}

export const StatsBar: React.FC<StatsBarProps> = ({
  total,
  completed,
  active,
}) => {
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <StatItem label="Total" value={total} emoji="📋" />
      <StatItem
        label="Ativas"
        value={active}
        emoji="⚡"
      />
      <StatItem
        label="Concluídas"
        value={completed}
        emoji="✅"
      />
      <StatItem
        label="Progresso"
        value={`${completionPercentage}%`}
        emoji="📊"
      />
    </View>
  );
};

interface StatItemProps {
  label: string;
  value: string | number;
  emoji: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, emoji }) => (
  <View style={styles.statItem}>
    <Text style={styles.emoji}>{emoji}</Text>
    <View style={styles.statContent}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: CONSTANTS.COLORS.PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 0,
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 8,
  },
  statItem: {
    flex: 1,
    minWidth: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
  statContent: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
});
