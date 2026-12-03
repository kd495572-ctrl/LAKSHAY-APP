import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar
} from 'react-native';

export default function App() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      setRunning(false);
    }

    return () => clearInterval(timer);
  }, [running, seconds]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const features = [
    ['📱', 'App Control', 'Manage distractions'],
    ['🎙️', 'Voice Assistant', 'Voice commands'],
    ['📚', 'Study Manager', 'Manage your studies'],
    ['🎯', 'Focus Mode', 'Stay focused']
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080D18" />

      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.logo}>LAKSHYA</Text>
          <Text style={styles.tagline}>YOUR GOAL. YOUR DISCIPLINE.</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.heading}>Welcome Back!</Text>
          <Text style={styles.subheading}>
            Every second takes you closer to your goal.
          </Text>
        </View>

        <View style={styles.timerBox}>
          <Text style={styles.timerTitle}>FOCUS TIMER</Text>
          <Text style={styles.timer}>{formatTime()}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.startButton}
              onPress={() => setRunning(!running)}
            >
              <Text style={styles.buttonText}>
                {running ? 'PAUSE' : 'START'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => {
                setRunning(false);
                setSeconds(1500);
              }}
            >
              <Text style={styles.buttonText}>RESET</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>YOUR TOOLS</Text>

        {features.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Text style={styles.icon}>{item[0]}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item[1]}</Text>
              <Text style={styles.cardSub}>{item[2]}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            DISCIPLINE IS THE KEY TO SUCCESS
          </Text>
          <Text style={styles.version}>LAKSHYA v1.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D18',
    paddingHorizontal: 20
  },
  header: {
    marginTop: 35,
    alignItems: 'center'
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38BDF8',
    letterSpacing: 5
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 6
  },
  welcome: {
    marginTop: 35
  },
  heading: {
    fontSize: 25,
    color: 'white',
    fontWeight: 'bold'
  },
  subheading: {
    color: '#94A3B8',
    marginTop: 8
  },
  timerBox: {
    backgroundColor: '#151F32',
    borderRadius: 20,
    padding: 25,
    marginTop: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#263B5A'
  },
  timerTitle: {
    color: '#38BDF8',
    letterSpacing: 3,
    fontWeight: 'bold'
  },
  timer: {
    color: 'white',
    fontSize: 55,
    fontWeight: 'bold',
    marginVertical: 20
  },
  buttons: {
    flexDirection: 'row',
    gap: 12
  },
  startButton: {
    backgroundColor: '#0284C7',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 10
  },
  resetButton: {
    backgroundColor: '#334155',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 10
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  sectionTitle: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 15
  },
  card: {
    backgroundColor: '#151F32',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#263B5A'
  },
  icon: {
    fontSize: 27,
    marginRight: 15
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  cardSub: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 12
  },
  arrow: {
    color: '#38BDF8',
    fontSize: 27
  },
  footer: {
    alignItems: 'center',
    marginVertical: 35
  },
  footerText: {
    color: '#38BDF8',
    fontSize: 10,
    letterSpacing: 1
  },
  version: {
    color: '#64748B',
    marginTop: 10
  }
});
