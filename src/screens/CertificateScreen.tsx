import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import type { CertificateData } from '../types/course';
import * as progressStorage from '../services/progressStorage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    padding: 20,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 32,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#6366F1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  badge: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  sub: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#6366F1',
    marginBottom: 16,
  },
  line: {
    width: '80%',
    height: 2,
    backgroundColor: '#e2e8f0',
    marginVertical: 12,
  },
  meta: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  footer: {
    marginTop: 32,
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
});

export default function CertificateScreen({ data: dataProp }: { data: CertificateData | null }) {
  const [data, setData] = useState<CertificateData | null>(dataProp ?? null);

  useEffect(() => {
    if (dataProp) {
      setData(dataProp);
    } else {
      progressStorage.loadCertificate().then(setData);
    }
  }, [dataProp]);

  if (!data) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <Text style={styles.title}>Loading...</Text>
      </View>
    );
  }

  const date = new Date(data.completedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.card}>
        <Text style={styles.badge}>🏆</Text>
        <Text style={styles.title}>Certificate of Completion</Text>
        <Text style={styles.sub}>CodeKid — HTML, CSS, JS, React, Angular, Next.js & Node.js</Text>
        <Text style={styles.name}>{data.name}</Text>
        <View style={styles.line} />
        <Text style={styles.meta}>
          has completed the {data.scheduleLabel} learning plan{'\n'}
          with {data.totalStages} lessons.
        </Text>
        <View style={styles.line} />
        <Text style={styles.meta}>{date}</Text>
      </View>
      <Text style={styles.footer}>App and training courtesy TABSSOFT</Text>
      <Text style={[styles.footer, { marginTop: 4 }]}>Curriculum from freeCodeCamp • CodeKid</Text>
    </ScrollView>
  );
}
